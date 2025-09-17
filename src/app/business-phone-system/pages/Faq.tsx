
"use client";
import React, { useState } from "react"
import Image from "next/image"
import Sub from "@/app/assets/icons/Sub"
import Plus from "@/app/assets/icons/Plus"


interface FaqItem {
  title: string
  description: string
}

const Faq: React.FC = () => {
  const faqs: FaqItem[] = [
    {
      title: "What types of partnership programs does Calilio offer?",
      description:
        "Calilio offers three types of partnership programs; Affiliate, Solutions and Technology Partners.",
    },
    {
      title:
        "Do I need prior experience with cloud telephony to become a partner?",
      description:
        "No prior experience with cloud telephony is required to become a partner. We provide all the resources you need.",
    },
    {
      title: "Can I switch between partnership types later?",
      description:
        "Yes, you can switch between Affiliate, Solutions, or Technology partner programs depending on your business needs.",
    },
    {
      title: "Is there any cost associated with joining a partnership program?",
      description:
        "There is no initial cost to join. However, certain programs may have criteria to fulfill over time.",
    },
  ]

  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const handleToggle = (index: number) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index))
  }

  return (
    <div>
      <div className="pt-[96px] px-4 text-center mb-[48px]">
        <div className="flex justify-center items-center mb-4 gap-[10px]">
          <p className="text-[#003399] text-[12px] font-semibold leading-[100%] tracking-[6%]">
            Q&A
          </p>
        </div>
        <h1 className="font-outfit font-medium text-[45px] leading-[116%] tracking-[-1px] text-black">
          Frequently asked questions
        </h1>
      </div>

      <div className="flex flex-col max-w-[764px] rounded-[16px] mx-auto mb-[96px] overflow-hidden">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index
          return (
            <div
              key={index}
              onClick={() => handleToggle(index)}
              className={`w-full max-w-[768px] text-[#404348] cursor-pointer mx-auto py-[32px] px-[24px] sm:px-[32px] flex gap-[16px] sm:gap-[24px] flex-col sm:flex-row transition-all duration-300 ${
                isOpen ? "bg-[#F9FAFB]" : "bg-[#FFFFFF]"
              }`}
            >
              <div className="shrink-0 mt-1">{isOpen ? <Sub /> : <Plus />}</div>
              <div className="flex flex-col gap-2">
                <h1 className="text-lg leading-[100%] font-medium">
                  {faq.title}
                </h1>
                {isOpen && (
                  <p className="font-outfit font-normal text-base leading-[100%] tracking-[0px] text-[#404348]">
                    {faq.description}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="max-w-[768px] p-[32px] flex flex-col gap-[16px] rounded-[24px] mx-auto mb-[96px] bg-[#F8FAFC]">
        <div>
          <div className="flex items-center mb-[24px] justify-center">
            <Image height={56} width={120} src='/Avatar.png' alt="Avatar" />
          </div>
          <h1 className="font-outfit text-[#404348] font-medium mb-2 text-lg leading-[100%] text-center">
            Still have questions?
          </h1>
          <p className="font-outfit text-[#404348] font-normal text-base leading-[100%] text-center">
            Can’t find the answer you’re looking for? Please chat with our
            friendly team.
          </p>
        </div>
        <div className="w-[158px] rounded-[8px] py-3 mb-[22px] flex gap-[10px] items-center justify-center mx-auto bg-[#020C2C] text-white text-center">
          <h1>👋</h1>
          <h1>Get in touch</h1>
        </div>
      </div>
    </div>
  )
}

export default Faq
