import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { PageHeader } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Layouts/PageHeader',
  component: PageHeader,
  args: { title:'Обзор' },
} satisfies Meta<typeof PageHeader>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas }) {
    const target = canvas.getByRole('heading',{level:1})
    await expect(target).toBeVisible()
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { subtitle:'За месяц' } }
