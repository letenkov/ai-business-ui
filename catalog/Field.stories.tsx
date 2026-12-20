import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Field, Input } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Field',
  component: Field,
  args: { label:'Поиск', description:'Введите имя', children:props => <Input {...props}/> },
} satisfies Meta<typeof Field>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByLabelText('Поиск')
    await expect(target).toBeVisible()
    await expect(target).toHaveAccessibleDescription('Введите имя')
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { error:'Укажите имя' } }
