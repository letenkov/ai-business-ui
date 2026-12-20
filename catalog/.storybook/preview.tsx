import type { Preview } from '@storybook/react-vite'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/emerald.css'
import '@letenkov/ai-business-ui/themes/indigo.css'
import '@letenkov/ai-business-ui/themes/slate.css'
import '@letenkov/ai-business-ui/themes/plum.css'

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: { theme: { toolbar: { title: 'Theme', items: ['emerald','indigo','slate','plum'], dynamicTitle:true } } },
  initialGlobals: { theme: 'emerald' },
  parameters: { a11y: { test: 'error' } },
  decorators: [(Story, {globals}) => <div className="abu-theme" data-theme={globals.theme}><Story /></div>],
}
export default preview
