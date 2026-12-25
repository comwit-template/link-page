import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import Page from '../../../src/services/app/page/hand'
import { hand } from '../../mocks/api/app-hand'

const { faces } = sampleData.content
const meta = {
  id: 'app-hand',
  title: '사용자/건네기',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/hand' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '고르기' }
export const Picked: Story = {
  name: '친구에게 건네기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: new RegExp(`^${faces[2].label}`) }))
    await expect(await canvas.findByRole('img', { name: `${faces[2].label} 명함 QR` })).toBeInTheDocument()
  },
}
export const Closed: Story = { name: '로그인 전', beforeEach: () => { hand.find.mockResolvedValue(null) } }
