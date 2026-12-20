import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { MetricGrid, MetricCard } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Layouts/MetricGrid',
  component: MetricGrid,
  args: { children:<MetricCard label='Всего' value={0}/> },
} satisfies Meta<typeof MetricGrid>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByText('Всего')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { children:<MetricCard label='За день' value={10}/> } }
