import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { EmptyState } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  args: { title:'Нет записей' },
} satisfies Meta<typeof EmptyState>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByText('Нет записей')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { description:'Измените запрос' } }
