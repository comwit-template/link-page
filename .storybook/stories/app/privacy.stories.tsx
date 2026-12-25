import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/privacy'

const meta = {
  id: 'app-privacy',
  title: '사용자/개인정보 안내',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/privacy' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
