import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, fn } from 'storybook/test'
import { Navigation } from '@letenkov/ai-business-ui'

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  args: { navigation: [{id:'one',label:'Обзор'},{id:'two',label:'Архив'}], activeId:'one', onNavigate:fn() },
} satisfies Meta<typeof Navigation>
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
