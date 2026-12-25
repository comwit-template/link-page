import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/meetings'
import { meeting, resetMeetings } from '../../mocks/api/admin-meeting'

const meta = {
  id: 'admin-meetings',
  title: '어드민/약속 쪽지',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Answered: Story = {
  name: '답했다고 표시',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click((await canvas.findAllByRole('button', { name: '답했어요' }))[0])
    await expect(meeting.setAnswered).toHaveBeenCalledWith('1', true)
  },
}
export const Empty: Story = { name: '쪽지 없음', beforeEach: () => resetMeetings([]) }
