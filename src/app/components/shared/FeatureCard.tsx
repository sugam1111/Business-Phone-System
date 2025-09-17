import React from "react";

type FeatureCardProps = {
  icon: React.ReactNode; 
  title: string;
  description: string;
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="w-full sm:max-w-[367px] h-auto bg-[#F0F3F9] shadow-sm rounded-[24px] p-2">
      <div className="bg-white w-full h-full border flex flex-col rounded-[24px]">
        <div className="pt-[20px] sm:pt-[39px] pl-[16px] sm:pl-[24px] pb-[16px] sm:pb-[32px]">
          {icon}
        </div>
        <h1 className="text-black px-4 sm:px-6 pb-2 sm:pb-4 font-[Outfit] font-[500] text-[20px] sm:text-[24px] leading-[120%]">
          {title}
        </h1>
        <p className="font-[Outfit] px-4 pb-[47px] sm:px-6 text-[#5F6062] font-[400] text-[14px] sm:text-[16px] leading-[140%] overflow-hidden">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
