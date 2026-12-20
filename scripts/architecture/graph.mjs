import { realpathSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import ts from 'typescript'
import { allowed, canUse, layerFor } from './layers.mjs'

const peers = new Set(['react', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-dom'])
const forbidden = new Set([
  'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon',
  'localStorage', 'sessionStorage', 'indexedDB', 'cookie', 'cookieStore',
  'process', 'Deno', 'Bun', 'dangerouslySetInnerHTML', 'innerHTML', 'outerHTML',
  'insertAdjacentHTML', 'accessToken', 'authToken', 'authorization',
])
const mixed = /^(index|feedback|data-display|fields)\.(?:tsx|js|d\.ts)$/
const code = /\.[cm]?[jt]sx?$/

function checkCycles(edges) {
  const visited = new Set()
  const stack = new Set()
  function visit(file) {
    if (stack.has(file)) throw Error('Dependency cycle: ' + [...stack, file].join(' -> '))
    if (visited.has(file)) return
    stack.add(file)
    for (const target of edges.get(file) ?? []) visit(target)
    stack.delete(file)
    visited.add(file)
  }
  for (const file of edges.keys()) visit(file)
}

function moduleRef(node) {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return node.moduleSpecifier
  if (ts.isExternalModuleReference(node)) return node.expression
  if (ts.isImportTypeNode(node)) return node.argument.literal
  if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(node.expression) && node.expression.text === 'require'))) {
    return node.arguments[0] ?? node
  }
}

function inspect(node, fail) {
  if (ts.isIdentifier(node) && forbidden.has(node.text)) fail(node, 'Forbidden capability ' + node.text)
  if (ts.isStringLiteralLike(node) && (ts.isElementAccessExpression(node.parent) ||
      node.parent.name === node || node.parent.propertyName === node) && forbidden.has(node.text)) {
    fail(node, 'Forbidden capability ' + node.text)
  }
  if (ts.isMetaProperty(node) && node.keywordToken === ts.SyntaxKind.ImportKeyword) {
    fail(node, 'Core must not read import.meta')
  }
}

// All files are roots, even if a forbidden dependency is not reachable today.
export function checkGraph(root, names, options) {
  const files = names.filter(name => code.test(name))
  const edges = new Map(files.map(name => [name, new Set()]))
  const program = ts.createProgram(files.map(f => resolve(root, f)), {
    ...options, noResolve:true, noLib:true, types:[], allowJs:true,
  })
  const checker = program.getTypeChecker()

  function inspectFile(name) {
    const source = program.getSourceFile(resolve(root, name))
    const layer = layerFor(name)
    if (!mixed.test(name) && name !== 'css.d.ts' && !Object.hasOwn(allowed, layer)) {
      throw Error(name + ': unclassified core file')
    }
    function fail(node, message) {
      const pos = source.getLineAndCharacterOfPosition(node.getStart(source))
      throw Error(name + ':' + (pos.line + 1) + ':' + (pos.character + 1) + ' ' + message)
    }
    if (source.parseDiagnostics.length) throw Error(name + ': invalid syntax')
    if (source.referencedFiles.length || source.typeReferenceDirectives.length || source.libReferenceDirectives.length) {
      throw Error(name + ': triple-slash reference outside module graph')
    }

    function dependency(node, ref, owner) {
      if (!ts.isStringLiteralLike(ref)) fail(ref, 'Computed import')
      const spec = ref.text
      const result = ts.resolveModuleName(spec, source.fileName, options, ts.sys).resolvedModule
      if (peers.has(spec)) {
        if (owner === 'foundations' || owner === 'themes') fail(ref, 'React in ' + owner)
        if (result && !result.isExternalLibraryImport) fail(ref, 'Redirected peer ' + spec)
        return
      }
      if (!result || result.isExternalLibraryImport) fail(ref, 'Unresolved or external import -> ' + spec)
      // TypeScript chooses .d.ts over .js. For emitted JS inspect the actual runtime target.
      const runtime = /\.[cm]?js$/.test(name)
      if (runtime && (!spec.startsWith('.') || !/\.[cm]?js$/.test(spec))) {
        fail(ref, 'Invalid runtime path ' + spec)
      }
      const path = runtime ? resolve(source.fileName, '..', spec) : result.resolvedFileName
      if (!ts.sys.fileExists(path)) fail(ref, 'Missing module ' + spec)
      const target = relative(root, realpathSync(path)).replaceAll('\\', '/')
      if (!edges.has(target)) fail(ref, 'Outside core -> ' + spec + ' -> ' + target)
      if (/^index\./.test(target)) fail(ref, 'Import through public entry -> ' + target)
      edges.get(name).add(target)
      if (/^index\./.test(name) && ts.isExportDeclaration(node)) return
      // Only this type crosses the old flat modules. Other imports use layered directories.
      const bindings = node.importClause?.namedBindings
      if (/^data-display\./.test(name) && /^feedback\./.test(target) &&
          node.importClause?.isTypeOnly && !node.importClause.name && bindings &&
          ts.isNamedImports(bindings) && bindings.elements.length === 1 &&
          (bindings.elements[0].propertyName ?? bindings.elements[0].name).text === 'Tone') return
      const dest = layerFor(target)
      if (!owner || !dest || !canUse(owner, dest)) fail(ref, 'Layer violation -> ' + target)
    }

    for (const statement of source.statements) {
      const owner = layerFor(name, statement.name?.text)
      if (!owner && !ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) {
        fail(statement, 'Unclassified declaration')
      }
      function visit(node) {
        if ((owner === 'foundations' || owner === 'themes') &&
            (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node))) {
          fail(node, 'JSX in ' + owner)
        }
        inspect(node, fail)
        const ref = moduleRef(node)
        if (ref) dependency(node, ref, owner)
        if (owner && mixed.test(name) && ts.isIdentifier(node)) {
          for (const declaration of checker.getSymbolAtLocation(node)?.declarations ?? []) {
            if (declaration.parent !== source || declaration === statement) continue
            const other = layerFor(name, declaration.name?.text)
            if (other && !canUse(owner, other)) fail(node, owner + ' -> ' + other + ' via ' + node.text)
          }
        }
        ts.forEachChild(node, visit)
      }
      visit(statement)
    }
  }
  // Finish the other files first so a diagnostic can include the route
  // through a re-export, even if directory order puts the leaf first.
  const problems = new Map()
  for (const file of files) {
    try { inspectFile(file) }
    catch (error) { problems.set(file, error.message) }
  }
  if (problems.size) {
    const parents = new Map()
    const queue = files.filter(f => /^index\./.test(f))
    for (const entry of queue) parents.set(entry, null)
    for (const file of queue) {
      for (const next of edges.get(file)) {
        if (parents.has(next)) continue
        parents.set(next, file)
        queue.push(next)
      }
    }
    const messages = []
    for (const [file, problem] of problems) {
      const path = [problem]
      for (let p = parents.get(file); p; p = parents.get(p)) path.unshift(p)
      messages.push(path.join(' -> '))
    }
    throw Error(messages.join('\n'))
  }
  checkCycles(edges)
  return edges.size
}
