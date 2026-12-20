import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { Textarea } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Primitives/Textarea',
  component: Textarea,
  args: { 'aria-label':'Поиск' },
} satisfies Meta<typeof Textarea>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByLabelText('Поиск')
    await expect(target).toBeVisible()
    await userEvent.type(target,'B')
    await expect(target).toHaveValue('B')
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { disabled:true } }
