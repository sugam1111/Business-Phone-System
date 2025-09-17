"use client";


import PhoneNumberSharing from "@/app/assets/icons/PhoneNumberSharing";
import FeatureCard from "@/app/components/shared/FeatureCard";
import React, { useState } from "react";

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"incoming" | "outgoing">("incoming");

  return (
    <div className="bg-[#F0F3F9]">
      <div className="max-w-[1144px] mx-auto px-5">
        <div className="pt-[96px] pb-[32px] max-w-[660px] mx-auto ">
          <div>
            <p className="font-semibold text-center text-[12px] leading-[100%] tracking-[0.06em] text-[#003399]">
              FEATURES
            </p>

            <h1 className="text-center px-[39px] pt-[14px] text-[#292A2E] font-[500] text-[45px] leading-[116%] tracking-[-1px] font-[Outfit]">
              Features of Calilio’s Office Phone System — for Small to Large
              Businesses
            </h1>

            <p className="text-center pt-[20px] font-[400] text-[17px] leading-[140%] tracking-[0] text-[#404348] font-[Outfit]">
              The virtual office phone system from Calilio has various call
              management features, whether for startups, small businesses, or
              enterprises. Whether handling incoming or outgoing calls, Calilio
              helps you reduce wait times and improve customer service.
            </p>
          </div>

          <div className="max-w-[234px] mx-auto mt-[48px] rounded-[50px] py-[10px] px-[24px] bg-white flex justify-between text-[#4A4D53] font-semibold tracking-[8%] cursor-pointer">
            <div
              className={`${
                activeTab === "incoming" ? "text-[#003399]" : "text-gray-500"
              }`}
              onClick={() => setActiveTab("incoming")}
            >
              INCOMING
            </div>
            <span>|</span>
            <div
              className={`${
                activeTab === "outgoing" ? "text-[#003399]" : "text-gray-500"
              }`}
              onClick={() => setActiveTab("outgoing")}
            >
              OUTGOING
            </div>
          </div>
        </div>

        <div className=" pb-[112px]">
  {activeTab === "incoming" && (
    <div className="flex flex-col justify-center items-center lg:flex-row lg:justify-between gap-5">
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="Phone Number Sharing"
        description="Allows multiple agents to use the same business phone number, ensuring that no incoming call is missed."
      />
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="Call Recording"
        description="Record conversations to monitor quality, train new agents, and resolve disputes effectively."
      />
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="IVR System"
        description="Automatically direct callers to the right department, reducing wait times and improving efficiency."
      />
    </div>
  )}

  {activeTab === "outgoing" && (
    <div className="flex flex-col justify-center items-center lg:flex-row lg:justify-between gap-5">
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="Click-to-Call"
        description="Agents can dial numbers directly from the CRM with a single click, improving productivity."
      />
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="Auto Dialer"
        description="Automatically dials numbers from a list to save time and boost outbound calling efficiency."
      />
      <FeatureCard
        icon={<PhoneNumberSharing />}
        title="Call Scheduling"
        description="Schedule calls for later and ensure timely follow-ups with clients and prospects."
      />
    </div>
  )}
</div>

      </div>
    </div>
  );
};

export default Features;
