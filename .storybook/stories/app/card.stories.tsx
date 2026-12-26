import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { viewFace } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/card'
import { card } from '../../mocks/api/app-card'
import { meeting } from '../../mocks/api/app-meeting'

const { content } = sampleData
const [first] = content.faces
const at = (slug: string) => ({ nextjs: { navigation: { pathname: `/${slug}`, segments: [['slug', slug]] } } })
const meta = {
  id: 'app-card',
  title: '사용자/명함',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '첫 화면' }
export const Guest: Story = { name: '손님에게', parameters: at(content.faces[1].slug) }
export const Friend: Story = { name: '친구에게', parameters: at(content.faces[2].slug) }
export const Turned: Story = {
  name: '뒷면',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click((await canvas.findAllByRole('button', { name: '명함 QR 보기' }))[0])
    await expect((await canvas.findAllByRole('link', { name: '연락처 저장' }))[0]).toHaveAttribute(
      'href',
      `/${first.slug}/contact.vcf`,
    )
  },
}
export const OnlyMeeting: Story = {
  name: '일정 문의 보내기',
  beforeEach: () => {
    const face = { ...first, cards: first.cards.map((item) => ({ ...item, on: item.kind === 'meet' })) }
    card.find.mockResolvedValue(viewFace(content, face))
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(await canvas.findByRole('button', { name: new RegExp(content.meet.modes[0].name) }))
    await userEvent.click(await page.findByRole('button', { name: '일정 문의 보내기' }))
    await expect(meeting.send).not.toHaveBeenCalled()
    await userEvent.type(page.getByRole('textbox', { name: /이름/ }), '한지우')
    await userEvent.type(page.getByRole('textbox', { name: /전화번호나 이메일/ }), 'jiwoo@example.com')
    await userEvent.click(page.getByRole('checkbox'))
    await userEvent.click(page.getByRole('button', { name: '일정 문의 보내기' }))
    await expect(await page.findByRole('status')).toHaveTextContent('일정 문의를 보냈습니다')
    await expect(meeting.send).toHaveBeenCalledWith(expect.objectContaining({ name: '한지우', mode: 0 }))
  },
}
export const Types: Story = {
  name: '긴 한글 이름과 다른 글씨체',
  beforeEach: () => {
    card.find.mockResolvedValue(
      viewFace(content, {
        ...first,
        title: { first: '느린오후', second: '종이가게' },
        type: 'gothic',
        edge: '#24408e',
        shows: ['phone', 'email', 'instagram', 'website', 'address'],
      }),
    )
  },
}
export const Missing: Story = { name: '없는 명함', beforeEach: () => { card.find.mockResolvedValue(null) } }
