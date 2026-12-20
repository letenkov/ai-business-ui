import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { Select } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Primitives/Select',
  component: Select,
  args: { 'aria-label':'Поиск', children:<><option>A</option><option>B</option></> },
} satisfies Meta<typeof Select>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvas }) {
    const target = canvas.getByLabelText('Поиск')
    await expect(target).toBeVisible()
    await userEvent.selectOptions(target,'B')
    await expect(target).toHaveValue('B')
  },
}
export const Alternative: Story = { args: { disabled:true } }
