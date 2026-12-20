// Named imports across layers must point down. The public entry may re-export
// any layer, but is never an internal dependency.
export const allowed = {
  foundations: [],
  primitives: ['foundations'],
  components: ['foundations', 'primitives'],
  layouts: ['foundations', 'primitives', 'components'],
  patterns: ['foundations', 'primitives', 'components', 'layouts'],
  themes: ['foundations'],
}

// Protect against reintroducing mixed definitions in the public entry.
// Props have the same owner as their component.
const symbols = {
  foundations: ['Tone'],
  primitives: ['Button', 'Input', 'Select', 'Textarea', 'classes'],
  components: ['Navigation', 'NavItem', 'Brand', 'Panel', 'Field', 'FieldControl',
    'Feedback', 'Loading', 'EmptyState', 'MetricCard', 'StatusBadge', 'TableRegion', 'revealControl'],
  layouts: ['AppShell', 'PageHeader', 'MetricGrid'],
}

export function layerFor(file, symbol) {
  if (file.includes('/')) return file.split('/')[0]
  const name = symbol?.replace(/Props$/, '')
  return Object.keys(symbols).find(layer => symbols[layer].includes(name))
}

export function canUse(from, to) {
  return from === to || allowed[from]?.includes(to)
}
