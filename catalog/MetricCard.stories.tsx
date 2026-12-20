import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { MetricCard } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/MetricCard',
  component: MetricCard,
  args: { label:'Всего', value:0 },
} satisfies Meta<typeof MetricCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByText('0')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { variant:'warning', value:125 } }
