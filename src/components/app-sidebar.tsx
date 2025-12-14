'use client'

import { drawerItems, footerItems } from '@/utils/drawerItems'
import Image from 'next/image'
import logo from '../assets/Logo.png'
import SidebarItems from './sidebarItems'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
} from './atoms/sidebar'
import { DrawerItem, userRole } from '@/types/userRole'
import { getUserInfo } from '@/utils/auth.service'

export function AppSidebar() {
const user = getUserInfo()
const role = (user as { role?: userRole })?.role?.toLowerCase()?? ''
  const roleBasedItems = drawerItems(role as userRole)

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="h-[74px]">
            <Image
              src={logo}
              height={50}
              width={50}
              alt="logo"
              className="h-auto py-4"
            />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {roleBasedItems.map((item: DrawerItem) => (
                <SidebarItems item={item} key={item.title} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-white">
        <SidebarMenu>
          {footerItems.map((item: DrawerItem) => (
            <SidebarItems item={item} key={item.title} />
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
