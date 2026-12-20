import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Feedback } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Feedback',
  component: Feedback,
  args: { tone:'info', announce:'status', children:'Сохранено' },
} satisfies Meta<typeof Feedback>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByRole('status')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { tone:'error', announce:'alert', children:'Ошибка' } }
