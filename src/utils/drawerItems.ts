import { USER_ROLE } from '@/constant/role'
import { DrawerItem, userRole } from '@/types/userRole'
import { SubscriptIcon, User } from 'lucide-react'
import { FiLogOut } from 'react-icons/fi'
import { GoReport } from 'react-icons/go'
import { MdDashboard } from 'react-icons/md'



export const drawerItems = (role: userRole): DrawerItem[] => {
  const roleMenus: DrawerItem[] = []
  
  switch (role) {
    case USER_ROLE.ADMIN:
      roleMenus.push(
        {
          title: 'Dashboard',
          path: `/`,
          icon: MdDashboard,
        },
        {
          title: 'User List',
          path: `${role}/user-list`,
          icon: User,
        },
        {
          title: 'Subscription’s',
          path: `${role}/subscription-info`,
          icon: SubscriptIcon,
        },
        {
          title: 'Market Report',
          path: `${role}/market-report`,
          icon: GoReport,
        },
       
     
      )
      break

 
  }

  return [...roleMenus]
}

export const footerItems = [
 
  {
    title: 'Logout',
    path: '#',
    icon: FiLogOut,
  },
]
