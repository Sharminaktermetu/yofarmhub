import { Copy, Edit } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import image from "@/assets/image/Frame 2147226561.png"
import Link from 'next/link'
const DiagnosticePage = () => {
  return (
    <div className='flex w-full items-center justify-center mx-auto h-screen bg-[#F6FAFF]'>
  <div className='w-80 bg-white p-4 rounded-md relative'>
    
    <div className="flex justify-end">
      <Link href="/dashboard/diagnostic/edit-profile"><Edit className="text-[#1C88FF] cursor-pointer" /></Link>
    </div>
    <div className='flex flex-col justify-center items-center '>
     <Image alt='' src={image} />
    
    <h2>Diagnostic Center</h2>
    <p>Dhanmondi, Dhaka.</p>
    <p className='flex items-center gap-1 text-[#1C88FF]'>
      DIG548S51 <Copy className="w-4 h-4 cursor-pointer" />
    </p>
    </div>

    
  </div>
</div>

  )
}

export default DiagnosticePage
