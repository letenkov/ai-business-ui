import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, fn } from 'storybook/test'
import { Button } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: { children:'Сохранить', variant:'primary', onClick:fn() },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas, args }) {
    const target = canvas.getByRole('button')
    await expect(target).toBeVisible()
    await userEvent.click(target)
    await expect(args.onClick).toHaveBeenCalled()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { busy:true, variant:'secondary' } }
