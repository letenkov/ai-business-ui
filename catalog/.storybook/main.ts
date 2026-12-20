import type { StorybookConfig } from '@storybook/react-vite'
import { fileURLToPath } from 'node:url'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    config.resolve = {
      ...config.resolve,
      alias: { '@letenkov/ai-business-ui': fileURLToPath(new URL('../../dist', import.meta.url)) },
      dedupe: ['react','react-dom'],
    }
    return config
  },
}
export default config
