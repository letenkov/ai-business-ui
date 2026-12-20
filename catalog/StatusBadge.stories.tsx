import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { StatusBadge } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  args: { text:'Готово', tone:'success' },
} satisfies Meta<typeof StatusBadge>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByText('Готово')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { tone:'warning', text:'Проверка' } }
