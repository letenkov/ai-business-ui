import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TableRegion } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/TableRegion',
  component: TableRegion,
  args: { label:'Записи', children:<table><tbody><tr><td>Атлас</td></tr></tbody></table> },
} satisfies Meta<typeof TableRegion>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByRole('region',{name:'Записи'})
    await expect(target).toBeVisible()
    target.focus()
    await expect(target).toHaveFocus()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { label:'Архив' } }
