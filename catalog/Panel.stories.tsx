import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Panel } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Panel',
  component: Panel,
  args: { title:'Записи', children:'Список' },
} satisfies Meta<typeof Panel>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByRole('region',{name:'Записи'})
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { actions:<button>Добавить</button> } }
