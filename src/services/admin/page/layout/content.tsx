'use client'

import { CreditCardIcon, InboxIcon, PencilIcon, UserRoundCogIcon } from '@comwit/ui/icons'

import { adminRoutes } from '@/lib/admin-routes'
import { useAdminUser } from '@/services/admin/state/user'
import { AdminShell, type AdminNavGroup } from '@/services/admin/_components'

const navGroups: AdminNavGroup[] = [
  {
    label: '명함',
    items: [
      { label: '약속 쪽지', href: adminRoutes.dashboard, icon: InboxIcon },
      { label: '앞면', href: adminRoutes.faces, icon: CreditCardIcon },
      { label: '연락처와 카드', href: adminRoutes.site, icon: PencilIcon },
    ],
  },
  {
    label: '설정',
    items: [{ label: '내 계정', href: adminRoutes.account, icon: UserRoundCogIcon }],
  },
]

const adminBrand = (
  <span className="flex items-center gap-2.5 text-title-md leading-none font-bold text-foreground">
    <span className="h-[15px] w-[27px] border-b-4 border-[#e2421c] bg-sheet ring-1 ring-black/10" aria-hidden="true" />
    명함 관리
  </span>
)

/** Keep user subscriptions and UI in children of the hydration adapter. */
export function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = useAdminUser((state) => ({
    me: state.me.data,
    actions: state.actions,
  }))

  async function handleSignOut() {
    await adminUser.actions.signOut()
  }

  if (!adminUser.me) return null

  return (
    <AdminShell
      brand={adminBrand}
      navGroups={navGroups}
      homeHref={adminRoutes.dashboard}
      onSignOut={handleSignOut}
    >
      {children}
    </AdminShell>
  )
}
