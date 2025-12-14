'use client'
import React from 'react'


import Image from 'next/image'


import { useFetchResourceQuery } from '@/redux/api/curd'
import { authRoutes } from '@/constants/end-point'
import { tagTypes } from '@/redux/tag-types'


const AppBar = () => {
  const { data: myProfile } = useFetchResourceQuery({
    url: authRoutes.myProfile,
    tags: tagTypes.auth
  });

  return (
    <div className="flex items-center justify-between p-4  w-full">
      <div className="flex-1 max-w-[730px] relative">
      <h2 className='font-bold'>Hello, Harrison Mathovu.</h2>
      <p>I hope you are having a good day.</p>
      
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
