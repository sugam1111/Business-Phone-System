import Tick from "@/app/assets/icons/Tick";
import Button from "@/app/components/shared/Button";
import React from "react";


interface Steps {
  title:string;
  para:string
}

interface Props {
  title : string;
  paragraph : string;
  steps : Steps[]

}

const Steps = ({title, paragraph, steps}:Props) => {
  return (
    <div className="max-w-[1142px] mx-auto flex flex-col items-center justify-center lg:flex-row lg:items-start lg:justify-between px-5 gap-[36px] lg:gap-[48px] py-[95px]">
  <div className="max-w-[343px] lg:max-w-[414px]  ">
    <h1 className="text-[#000A1F] pb-[16px] lg:pb-5 text-[34px] lg:text-[45px] font-medium">
    {title}
      </h1>
    <p className="text-[14px] lg:text-[17px] text-[#404348] pb-0 lg:pb-[48px]">
    {paragraph}
    </p>
    <Button className="hidden lg:block max-w-[197px]">Get Started</Button>
  </div>

  <div className="relative max-w-[343px] lg:max-w-[522px] flex flex-col gap-[36px]">
    <div
      className="
        absolute 
        left-[13px] 
        top-[20px] 
        bottom-[50px] sm:bottom-[55px] lg:bottom-[45px]  
        border-l border-black border-dotted
      "
    />
    {steps.map((item, index) => (
      <div key={index} className="flex gap-[18px]">
        <div className="relative z-10"><Tick /></div>
        <div className="flex flex-col  gap-2 relative z-10">
          <div className="text-black font-medium text-2xl leading-[100%]">
            {item.title}
          </div>
          <div className="text-[#5F6062] text-[12px] lg:text-[16px] leading-[100%]">
            {item.para}
          </div>
        </div>
      </div>
    ))}
  </div>
  <Button className="lg:hidden min-w-[127px]">Get Started</Button>

</div>


  );
};

export default Steps;
