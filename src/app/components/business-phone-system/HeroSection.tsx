import React from "react";
import Button from "../shared/Button";

import Image from "next/image";
import Tick from "@/app/assets/icons/Tick";
import Calender from "@/app/assets/icons/Calender";
import Spark from "@/app/assets/icons/Spark";

const tickText = [
  { text: "Make and receive calls over the internet." },
  { text: "Make and receive calls over the internet." },
  { text: "Make and receive calls over the internet." },
  { text: "Make and receive calls over the internet." },
];

type GetStartedProps = {
  topH1 : string;
  title : string;
  paragraph : string;
  paragraph2 : string
}

const GetStarted = ({topH1, title, paragraph, paragraph2}:GetStartedProps) => {
  return (
    <div className="bg-[url('/Hero-banner-background.png')] bg-cover bg-center">
      <div className="max-w-[1204px] mx-auto md:flex px-4  md:px-0 gap-[39.8px]">
        <div className="relative max-w-[515px] pt-[68.12px] md:pt-[96px]  xl:px-0 mx-auto">
          <p className="font-semibold text-[12px] leading-[100%] tracking-[6%] text-[#003399]">
            {topH1}
          </p>
          <h1 className="w-full font-outfit text-[39px] md:text-[52px] pt-[14px] font-medium leading-[112%] -tracking-[1.1px] bg-gradient-to-r from-[#003399] to-[#020B2C] bg-clip-text text-transparent">
            {title}
          </h1>

          <p className="font-outfit pt-[20px] text-[16px] md:text-[20px] leading-[144%] tracking-[0.1%] text-[#31343A]">
            {paragraph}
          </p>
          <p className="pt-[20px] pb-6 text-[16px] md:text-[20px] font-[500] leading-[100%] text-[#31343A]">
            {paragraph2}
          </p>
          <div className="flex flex-col gap-3">
            {tickText.map((item, index) => (
              <div key={index} className="flex gap-5 items-center">
                <div>{<Tick />}</div>
                <div className="text-[14px] md:text-[17px] text-[#404348]">{item.text}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 pb-[68.98px] md:pb-[109px] pt-[62px]">
            <Button className="min-w-[127px] ">Get Started</Button>
            <Button className="bg-black flex gap-2 items-center justify-center min-w-[180px]">
              <Calender />
              <h1>Book Free Demo</h1>
            </Button>
          </div>
          <div className="absolute top-16 -left-[32px] hidden lg:block">
            <Spark />
          </div>
        </div>
        <div className="pt-[96px] hidden xl:block">
          <Image
            className="max-w-[649.29px]"
            src="/hero.png"
            alt="Hero"
            width={650}
            height={500}
          />
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
