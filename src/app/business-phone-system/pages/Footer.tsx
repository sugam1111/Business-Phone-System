"use client"
import DarkLogo from "@/app/assets/icons/DarkLogo"
import Facebook from "@/app/assets/icons/Facebook"
import React from "react"
import X from "@/app/assets/icons/X"
import Linkeden from "@/app/assets/icons/Linkeden"
import Instagram from "@/app/assets/icons/Instagram"
import Tiktok from "@/app/assets/icons/Tiktok"
import Utube from "@/app/assets/icons/Utube"


const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col gap-6 max-w-[1228px] mx-auto mb-[36px] mt-[56px] px-4">
      <div>
        <DarkLogo />
      </div>

      <nav className="flex flex-wrap gap-2 sm:gap-3 text-[#4A4D53] text-[15px]">
        <span>Singapore</span>
        <span>|</span>
        <span>Australia</span>
        <span>|</span>
        <span>New Zealand</span>
      </nav>

      <div className="flex flex-wrap gap-4 sm:gap-6">
        <Facebook />
        <Utube />
        <X />
        <Linkeden />
        <Instagram />
        <Tiktok />
      </div>

      <div className="mt-[56px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
        <nav className="flex flex-wrap gap-2 sm:gap-3 text-[#4A4D53] text-[15px]">
          <span>Terms of Service</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Fair Use Policy</span>
          <span>|</span>
          <span>Refund Policy</span>
        </nav>
        <p className="text-[#4A4D53] text-[15px] text-left">
          © 2025 Calilio Inc. All rights reserved. Made in Singapore.
        </p>
      </div>
    </footer>
  )
}

export default Footer
