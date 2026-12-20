import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Brand } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Brand',
  component: Brand,
  decorators: [Story => <div className="abu-sidebar"><Story /></div>],
  args: { name:'Atlas' },
} satisfies Meta<typeof Brand>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByText('Atlas')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { icon:'A' } }
