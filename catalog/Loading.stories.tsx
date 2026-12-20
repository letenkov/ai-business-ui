import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Loading } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Loading',
  component: Loading,
  args: { label:'Загрузка' },
} satisfies Meta<typeof Loading>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByRole('status')
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { label:'Обновление' } }
