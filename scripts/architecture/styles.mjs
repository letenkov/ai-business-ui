import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as css from 'css-tree'

const colorFunctions = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark|device-cmyk)$/i

export function checkStyles(root, files) {
  const base = new Set()
  const themes = new Map()
  const references = []
  for (const file of files.filter(f => f.endsWith('.css'))) {
    const theme = file.startsWith('themes/') && file !== 'themes/base.css'
    const tokens = theme ? new Set() : base
    if (theme) themes.set(file, tokens)
    const ast = css.parse(readFileSync(join(root, file), 'utf8'), {
      filename:file, positions:true, parseCustomProperty:true,
      onParseError(error) { throw error },
    })
    function fail(node, message) {
      throw Error(file + ':' + node.loc.start.line + ' ' + message)
    }
    css.walk(ast, function(node) {
      if (node.type === 'Atrule' && node.name.toLowerCase() !== 'media') {
        fail(node, 'Forbidden CSS at-rule @' + node.name)
      }
      if (node.type === 'SelectorList' && this.rule?.prelude === node) {
        for (const selector of node.children) {
          const first = selector.children.first
          if (first?.type !== 'ClassSelector' || !first.name.startsWith('abu-')) {
            fail(selector, 'Unscoped selector ' + css.generate(selector))
          }
          if (selector.children.some(part => part.type === 'Combinator' && ['+', '~'].includes(part.name))) {
            fail(selector, 'Sibling selector can leave component scope')
          }
          if (theme && css.generate(selector) !== '.abu-theme[data-theme="' + file.slice(7, -4) + '"]') {
            fail(selector, 'Theme scope does not match file')
          }
        }
      }
      if (node.type === 'Url' || node.type === 'Raw' ||
          (node.type === 'Function' && /^(url|image-set|-webkit-image-set)$/i.test(node.name))) {
        fail(node, 'Forbidden CSS resource or unparsed value')
      }
      if (node.type === 'Declaration' && node.property.startsWith('--')) {
        if (!node.property.startsWith('--abu-')) fail(node, 'Unexpected CSS variable')
        if (!theme && node.property.startsWith('--abu-color-')) fail(node, 'Palette outside theme')
        tokens.add(node.property)
      }
      if (node.type === 'Function' && node.name === 'var') {
        references.push({name:node.children.first?.name, location:file + ':' + node.loc.start.line})
      }
      if (!theme && this.declaration && (node.type === 'Hash' ||
          (node.type === 'Function' && colorFunctions.test(node.name)) ||
          (node.type === 'Identifier' && css.lexer.matchType('named-color', node.name).matched))) {
        fail(node, 'Literal color outside theme')
      }
    })
  }
  for (const {name, location} of references) {
    if (base.has(name)) continue
    for (const [file, tokens] of themes) {
      if (!tokens.has(name)) throw Error(location + ' Missing ' + name + ' in ' + file)
    }
    if (!themes.size) throw Error(location + ' Missing ' + name)
  }
  return themes.size
}
