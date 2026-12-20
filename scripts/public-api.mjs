import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'
import { JSDOM } from 'jsdom'

const read = file => readFileSync(file, 'utf8')

// Resolve re-exports through the public entry, including type-only symbols.
function declarations(entry) {
  const program = ts.createProgram([entry], {
    strict: true, noEmit: true, types: [], target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  })
  const errors = ts.getPreEmitDiagnostics(program)
  if (errors.length) throw Error(errors.map(e => ts.flattenDiagnosticMessageText(e.messageText, '\n')).join('\n'))
  const checker = program.getTypeChecker()
  const root = checker.getSymbolAtLocation(program.getSourceFile(entry))
  const printer = ts.createPrinter({ removeComments: true, newLine: ts.NewLineKind.LineFeed })
  return Object.fromEntries(checker.getExportsOfModule(root).map(symbol => {
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    const signatures = target.getDeclarations().map(node => {
      // Parameter destructuring and local names are implementation details.
      if (ts.isFunctionDeclaration(node)) {
        const params = node.parameters.map((p, i) => ts.factory.updateParameterDeclaration(
          p, p.modifiers, p.dotDotDotToken, 'arg' + i, p.questionToken, p.type, p.initializer))
        node = ts.factory.updateFunctionDeclaration(node, node.modifiers, node.asteriskToken,
          node.name, node.typeParameters, params, node.type, undefined)
      }
      return printer.printNode(ts.EmitHint.Unspecified, node, node.getSourceFile()).replace(/\n */g, ' ')
    })
    return [symbol.name, signatures]
  }).sort(([a],[b]) => a.localeCompare(b, 'en')))
}

function cssContract(file) {
  const dom = new JSDOM('<style></style>')
  try {
    const style = dom.window.document.querySelector('style')
    style.textContent = read(file)
    const scopes = {}
    for (const rule of style.sheet.cssRules) {
      if (!rule.style) continue
      const names = Array.from(rule.style).filter(name => name.startsWith('--abu-'))
      if (names.length) (scopes[rule.selectorText] ??= []).push(...names)
    }
    for (const names of Object.values(scopes)) names.sort()
    return scopes
  } finally {
    dom.window.close()
  }
}

export async function publicApi(root = '.') {
  const file = path => resolve(root, path)
  const {name, type, exports: paths, peerDependencies, sideEffects} = JSON.parse(read(file('package.json')))
  const css = {}
  for (const [key, conditions] of Object.entries(paths)) {
    for (const path of Object.values(conditions)) {
      if (!existsSync(file(path))) throw Error('Missing export target: ' + key + ' -> ' + path)
    }
    if (key.endsWith('.css')) css[key] = cssContract(file(conditions.default))
  }
  const api = await import(pathToFileURL(file(paths['.'].import)))
  const runtime = Object.fromEntries(Object.keys(api).sort().map(key => [key, typeof api[key]]))
  return {name, type, paths, peerDependencies, sideEffects, runtime,
    declarations: declarations(file(paths['.'].types)), css}
}

// Print a review candidate only. Tests never update the accepted snapshot.
if (import.meta.main) console.log(JSON.stringify(await publicApi(), null, 2))
