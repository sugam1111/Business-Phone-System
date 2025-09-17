import Zapier from '@/app/assets/icons/Zapier'
import React from 'react'

const Demos = () => {
  return (
    <div className=' '>
      <div className=" w-fit border  border-[#a3a6ad] m-[5px] rounded-[14px] bg-[#F0F3F9BF]">
      <div className="flex justify-center items-center gap-[14px] rounded-[14px] text-black shadow m-[5px] border bg-white  border-[#a3a6ad] py-[10px] px-[14px]">
        <div><Zapier /> </div>
        <div className=''>
            <h1 className='font-medium text-[16px] leading-[100%]'>Zapier</h1>
            <h3 className='text-[14px] text-[#5F6062]'>Automation</h3>
        </div>
      </div>
     </div>
    </div>
  )
}

export default Demos
