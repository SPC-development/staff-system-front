import React from 'react'
import Image from 'next/image'
import PlusIcon from '@/public/icons/plus-icon.png'

const IconButton = () => {
  return (
    <button className='w-[429px] flex items-center justify-center gap-2 bg-success-500 text-white-100 font-inter font-bold text-16 rounded-default m-auto py-2.5'>
      <Image src={PlusIcon} alt={'PlusIcon'}   />
        IconButton
    </button>
  )
}

export default IconButton