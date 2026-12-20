import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, fn } from 'storybook/test'
import { AppShell } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Layouts/AppShell',
  component: AppShell,
  args: { navigation: [{id:'one',label:'Обзор'},{id:'two',label:'Архив'}], activeId:'one', onNavigate:fn(), brand:'Atlas', children:<h1>Обзор</h1> },
} satisfies Meta<typeof AppShell>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  async play({ canvasElement, canvas, args }) {
    const target = canvas.getByRole('button',{name:'Архив'})
    await expect(target).toBeVisible()
    await userEvent.click(target)
    await expect(args.onNavigate).toHaveBeenCalledWith('two')
    canvasElement.dataset.playPassed = 'true'
  },
}
export const Alternative: Story = { args: { activeId:'two' } }
