'use client'
import React from 'react'
import { Input } from '@/components/atoms/input'

import Image from 'next/image'
// import NotificationIcon from '@/assets/icons/Notification'
// import CartIcon from '@/assets/icons/CartIcon'
import { Search } from 'lucide-react'

import { useFetchResourceQuery } from '@/redux/api/curd'
import { authRoutes } from '@/constants/end-point'
import { tagTypes } from '@/redux/tag-types'


const AppBar = () => {
  const { data: myProfile } = useFetchResourceQuery({
    url: authRoutes.myProfile,
    tags: tagTypes.auth
  });

  return (
    <div className="flex items-center justify-between p-4  w-full shadow-md">
      <div className="flex-1 max-w-[730px] relative">
        <Input
          type="text"
          placeholder="Search..."
          className="w-full  text-black bg-[#F5F5F5]" // Add padding to the left
        />
        <span className="absolute inset-y-0 right-3 flex items-center text-gray-500">
          <Search className="w-5 h-5" />
        </span>
      </div>

      <div className="flex items-center space-x-4">
      

        <div className="flex items-center space-x-2">
          <Image
            src={myProfile?.result.userInfo.avatar || "/default-avatar.png"}
            alt="Profile Picture"
            width={30}
            height={30}
            className="rounded-full size-[30px]"
          />
          <div>
            <p className="text-sm font-semibold">{myProfile?.result.userInfo.username}</p>
         
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppBar
