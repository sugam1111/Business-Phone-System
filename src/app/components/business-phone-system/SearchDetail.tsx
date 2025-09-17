
import Down from '@/app/assets/icons/Down'
import Exclamatory from '@/app/assets/icons/Exclamatory'
import Headphone from '@/app/assets/icons/Headphone'
import Messaging from '@/app/assets/icons/Messaging'
import Picture from '@/app/assets/icons/Picture'
import React from 'react'

const SearchDetail = () => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-[660px] mx-auto border-[#E4E4E4CC] shadow-sm rounded-[8px] my-2 text-[#4A4B53] bg-white px-5 md:px-0">
        <div className="w-full flex justify-between items-center px-3 py-3 font-semibold text-[11px] leading-[100%] tracking-[8%]">
          <div className="flex gap-3 items-center py-[13px]">
            <button className="text-[#003399] font-semibold border lg:border-0 py-[3px] pl-3 pr-[7px] flex items-center">ALL <span className='block lg:hidden'><Down /></span></button>
            <span className='hidden lg:block'>|</span>
            <button className="font-semibold hidden lg:block">LOCAL</button>
            <span className='hidden lg:block'>|</span>
            <button className="font-semibold hidden lg:block">TOLL FREE</button>
            <span className='hidden lg:block'>|</span>
            <button className="font-semibold hidden lg:block">MOBILE</button>
          </div>
          <div className="flex">
            <button className="flex items-center h-fit py-[3px] pl-3  gap-2 border border-[#E4E4E4] rounded-[4px]">
              <h1 className="leading-[100%] tracking-[1.32px] font-semibold">ABILITY</h1>
              <Down />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2 border-t border-[#ECECEC]">
          <div className="flex flex-col items-start md:items-center gap-3 md:grid md:grid-cols-2 md:gap-3 lg:flex lg:flex-row lg:justify-between">
            <h1 className="font-semibold">+1 276 295 5732</h1>
            <div className="flex  gap-3">
              <button className="text-[10px] border px-2 rounded font-semibold">LOCAL</button>
              <div className="flex gap-2">
                <Headphone />
                <Messaging />
                <Picture />
              </div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <h1 className="font-semibold text-[#003399]">$ 4.00</h1>
            <Exclamatory />
            <button className="ml-2 border border-[#003399] text-[#003399] rounded px-3 py-1 font-semibold">BUY</button>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2 border-t border-[#ECECEC]">
          <div className="flex flex-col items-start md:items-center gap-3 md:grid md:grid-cols-2 md:gap-3 lg:flex lg:flex-row lg:justify-between">
            <h1 className="font-semibold">+1 276 295 5732</h1>
            <div className="flex  gap-3">
              <button className="text-[10px] border px-2 rounded font-semibold">TOLL FREE</button>
              <div className="flex gap-2">
                <Headphone />
                <Messaging />
              </div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <h1 className="font-semibold text-[#003399]">$ 4.00</h1>
            <Exclamatory />
            <button className="ml-2 border border-[#003399] text-[#003399] rounded px-3 py-1 font-semibold">BUY</button>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2 border-t border-[#ECECEC]">
          <div className="flex flex-col items-start md:items-center gap-3 md:grid md:grid-cols-2 md:gap-3 lg:flex lg:flex-row lg:justify-between">
            <h1 className="font-semibold">+1 276 295 5732</h1>
            <div className="flex items-center gap-3">
              <button className="text-[10px] border px-2 rounded font-semibold">LOCAL</button>
              <div className="flex gap-2">
                <Headphone />
                <Messaging />
              </div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <h1 className="font-semibold text-[#003399]">$ 2.00</h1>
            <Exclamatory />
            <button className="ml-2 border border-[#003399] text-[#003399] rounded px-3 py-1 font-semibold">BUY</button>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2 border-t border-[#ECECEC]">
          <div className="flex flex-col items-start md:items-center gap-3 md:grid md:grid-cols-2 md:gap-3 lg:flex lg:flex-row lg:justify-between">
            <h1 className="font-semibold">+1 276 295 5732</h1>
            <div className="flex items-center gap-3">
              <button className="text-[10px] border px-2 rounded font-semibold">LOCAL</button>
              <div className="flex gap-2">
                <Headphone />
                <Messaging />
                <Picture />
              </div>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <h1 className="font-semibold text-[#003399]">$ 4.00</h1>
            <Exclamatory />
            <button className="ml-2 border border-[#003399] text-[#003399] rounded px-3 py-1 font-semibold">BUY</button>
          </div>
        </div>

        <div className="text-[10px] px-3 py-3 border-t border-[#ECECEC]">
          <p className="flex gap-2 font-semibold">
            <Exclamatory /> Some Numbers May Require Proof Of ID And Address Registration According To Local Laws.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SearchDetail
