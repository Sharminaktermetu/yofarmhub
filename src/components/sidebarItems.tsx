import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { SidebarMenuButton, SidebarMenuItem } from './atoms/sidebar'
import { IDrawerProps } from '@/types/userRole'
import { removeUserInfo } from '@/utils/auth.service'

const SidebarItems: React.FC<IDrawerProps> = ({ item }) => {
  const linkPath = `/dashboard/${item.path}`
  const pathName = usePathname()
  const isActive = pathName === linkPath
  const router = useRouter()

  const handleLogout = () => {
    removeUserInfo('token') // clear localStorage / cookie
    console.log('User logged out')
    router.push('/login') // redirect after logout
  }

  return (
    <SidebarMenuItem className="bg-white rounded-md">
      <SidebarMenuButton
        asChild={item.title !== 'Logout'} // ✅ only wrap with Link if NOT logout
        className={`${
          isActive
            ? 'bg-primary text-white hover:bg-primary hover:text-white'
            : ''
        } my-1`}
      >
        {item.title === 'Logout' ? (
          // Logout item
          <button
            onClick={handleLogout}
            className="flex items-center w-full text-left"
          >
            <div className="size-[2rem] flex items-center justify-center">
              {item.icon ? <item.icon fill="red" /> : null}
            </div>
            <span>Logout</span>
          </button>
        ) : (
          // Normal link item
          <Link href={linkPath}>
            <div className="size-[2rem] flex items-center justify-center">
              {item.icon ? (
                <item.icon fill={isActive ? 'white' : ''} />
              ) : null}
            </div>
            <span>{item.title}</span>
          </Link>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export default SidebarItems
