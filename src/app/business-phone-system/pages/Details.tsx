"use client"
import Aifeature from "@/app/assets/icons/Aifeature"
import Apple from "@/app/assets/icons/Apple"
import Chrome from "@/app/assets/icons/Chrome"
import Playstore from "@/app/assets/icons/Playstore"
import React from "react"


interface DetailItem {
  title: string | React.ReactNode
}

interface DetailSection {
  category: string
  items: DetailItem[]
}

const AllDetails: DetailSection[] = [
  {
    category: "PRODUCTS",
    items: [
      { title: "Cloud Phone System" },
      { title: "Virtual Phone Numbers" },
      { title: "VoIP Phone Services" },
      { title: "Inbound Call Center" },
      { title: "Outbound Call Center" },
      { title: "Port Phone Number" },
      {
        title: (
          <div className="flex items-center gap-[6px] w-[125px]">
            <Aifeature />
            <h1 className="pb-3 pt-[24px] bg-[linear-gradient(92.91deg,_#886CC2_-4.6%,_#1BA1E3_109.98%)] bg-clip-text text-transparent">
              AI PRODUCTS
            </h1>
          </div>
        ),
      },
      { title: "AI Business Phone" },
      { title: "AI Call Center" },
      { title: "AI Call Transcription" },
      { title: "AI Call Reports" },
      { title: "Sentiment Analysis" },
      { title: "AI Call Summary" },
      {
        title: (
          <div className="flex items-center gap-[6px]">
            <h1>AI Reply</h1>
            <div className="font-outfit font-medium text-[11px] leading-[10px] text-[#059669] border border-[#059669] bg-[#ECFDF5] rounded-[70px] w-[36px] h-[18px] px-[7px] py-[4px] flex items-center justify-center">
              New
            </div>
          </div>
        ),
      },
      { title: "AI Paraphrasing" },
      {
        title: (
          <div className="font-outfit font-medium text-[11px] leading-[10px] text-[#003399] bg-[#F0F3F9] rounded-[70px] w-[79px] h-[18px] px-[7px] py-[4px] flex items-center justify-center">
            ComingSoon
          </div>
        ),
      },
    ],
  },
  {
    category: "FEATURES",
    items: [
      { title: "Global Calling" },
      { title: "Local & International SMS" },
      { title: "Voicemail" },
      { title: "Voicemail Transcription" },
      { title: "Call Recording" },
      { title: "Call Forwarding" },
      { title: "Call Transfer" },
      { title: "Call Notes" },
      { title: "Contact Tagging" },
      { title: "Custom Caller ID" },
      { title: "IVR" },
      { title: "Call Queue" },
      { title: "Live Call Monitoring" },
      { title: "Power Dialer" },
      {
        title: (
          <div className="flex items-center gap-[6px]">
            <span>Bulk SMS</span>
            <div className="font-outfit font-medium text-[11px] leading-[10px] text-[#003399] border border-[#003399] bg-[#F0F3F9] rounded-[70px] w-[79px] h-[18px] px-[7px] py-[4px] flex items-center justify-center">
              ComingSoon
            </div>
          </div>
        ),
      },
      {
        title: (
          <div className="flex items-center gap-1 cursor-pointer text-[#003399]">
            See all features <span className="text-2xl">→</span>
          </div>
        ),
      },
    ],
  },
  {
    category: "SOLUTIONS FOR",
    items: [
      { title: "Financial Services" },
      { title: "Insurance" },
      { title: "Non-Profit" },
      { title: "Education" },
      { title: "Legal/Law Firms" },
      { title: "Hotels" },
      { title: "Retail & E-commerce" },
      { title: "Real Estate" },
      { title: "Restaurants" },
      { title: "BPO Industry" },
      { title: "Construction Industry" },
      { title: "Healthcare" },
      { title: "Dental" },
      { title: "Recruiters & Staffing Agencies" },
      { title: "Tech Companies" },
    ],
  },
  {
    category: "COMPANY",
    items: [
      { title: "About Us" },
      { title: "Contact Us" },
      { title: "Pricing and Plans" },
      { title: "Cost & Tariff" },
      { title: "Legal Policies" },
      { title: "What's New" },
      { title: "Media Kit" },
      { title: <div className="font-bold mt-3">INTEGRATIONS</div> },
      { title: "Leadheed" },
      { title: "Pipedrive" },
      { title: "Pabbly Connect" },
      { title: "Hubspot" },
      { title: "Salesforce" },
      { title: "Zapier" },
    ],
  },
  {
    category: "RESOURCES",
    items: [
      { title: "Blog" },
      { title: "FAQs" },
      { title: "Help Center" },
      { title: "Support" },
      { title: "Downloads" },
      { title: "Demo" },
      { title: <div className="font-semibold">Tools</div> },
      { title: "Number Availability Checker" },
      { title: "Number portability Checker" },
    ],
  },
  {
    category: "COMPARISONS",
    items: [
      { title: "Callilio vs Ring Central" },
      { title: "Callilio vs 8x8" },
      { title: "Callilio vs Nextiva" },
      { title: "Callilio vs Openphone" },
      { title: "Callilio vs AirCall" },
      { title: "Callilio vs Grasshopper" },
      { title: "Callilio vs MightyCall" },
      { title: "Callilio vs JustCall" },
      { title: "All Comparisons" },
      { title: <div className="font-semibold">Downloads</div> },
      {
        title: (
          <div className="flex items-center gap-1">
            <Apple /> App Store
          </div>
        ),
      },
      {
        title: (
          <div className="flex items-center gap-1">
            <Playstore /> Play Store
          </div>
        ),
      },
      {
        title: (
          <div className="flex items-center gap-1">
            <Chrome /> Browser Extension
          </div>
        ),
      },
    ],
  },
]

const Details: React.FC = () => {
  return (
    <div className="w-full px-4 py-10">
      <div className="max-w-[1228px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {AllDetails.map((section, index) => (
            <div key={index}>
              <h2 className="font-bold text-[#1A202C] text-base mb-4">
                {section.category}
              </h2>
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="text-[#404348] text-sm leading-snug"
                  >
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <hr className="border-0 h-px bg-[#EDEEEF] my-6" />
    </div>
  )
}

export default Details
