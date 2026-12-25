import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/faces'
import { site } from '../../mocks/api/admin-site'

const [first] = sampleData.content.faces
const meta = {
  id: 'admin-faces',
  title: '어드민/앞면',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.faces } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Changed: Story = {
  name: '옆면 색과 글씨체 바꾸기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '옆면 남색' }))
    await userEvent.click(canvas.getByRole('button', { name: /타자기/ }))
    await userEvent.click(canvas.getByRole('switch', { name: '전화 보이기' }))
    const preview = canvas.getByRole('group', { name: '미리 보기', hidden: true })
    await expect(preview).toHaveTextContent(sampleData.content.contacts.phone)
    await userEvent.click(canvas.getAllByRole('button', { name: '저장' })[0])
    const [saved] = site.save.mock.lastCall!
    await expect(saved.faces.find(({ key }) => key === first.key)).toMatchObject({
      edge: '#24408e',
      type: 'typewriter',
      shows: [...first.shows, 'phone'],
    })
  },
}
