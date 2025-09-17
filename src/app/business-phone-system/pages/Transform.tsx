import Btn from "@/app/assets/icons/Btn";
import BottomCurve from "@/app/assets/icons/ButtomCurve";
import Spark from "@/app/assets/icons/Spark";
import Star from "@/app/assets/icons/Star";
import TopCurve from "@/app/assets/icons/TopCurve";
import React from "react";


const Transform = () => {
  return (
    <div className="">
      <div className="w-full relative my-[96px] bg-[#F9FAFB] pt-[96px] pb-[86px] px-4 sm:px-6 md:px-10">
        <div className="relative max-w-[593px] w-full flex flex-col gap-[10px] mx-auto text-center">
          <h1 className="text-[#000A1F] text-[28px] sm:text-[36px] md:text-4xl leading-[120%] font-outfit font-medium">
            Transform Your Business Communication with Calilio
          </h1>

          <p className="text-[16px] sm:text-[17px] text-[#31343A] px-0 sm:px-[20px] md:px-[48.5px] leading-[140%] font-outfit">
            Step into the future of seamless connectivity with Calilio. Choose
            our advanced business phone system and revolutionize your business
            communication today.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-2 text-[14px] sm:text-[16px] text-[#000A1F] font-outfit pt-2">
            <div className="flex items-center gap-1">
              <Star />
              <h1>4.9/5</h1>
            </div>
            <span className="hidden sm:inline">|</span>
            <h1>200+ Reviews</h1>
            <span className="hidden sm:inline">|</span>
            <h1>16+ Badges</h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-[48px] w-full justify-center">
            <button className="bg-[#003399] w-full sm:w-auto px-[36px] sm:px-[56px] rounded-lg py-[14px] text-white font-outfit text-base">
              Get Started
            </button>
            <button className="bg-black w-full sm:w-auto px-[36px] sm:px-[56px] rounded-lg py-[14px] text-white flex justify-center items-center gap-2 font-outfit text-base">
              <Btn />
              Book Free Demo
            </button>
          </div>

          {/* Spark Icon */}
          <div className="absolute top-[-25px] left-[20px] sm:left-[75px]">
            <Spark />
          </div>
        </div>

        {/* Top Curve */}
        <div className="absolute top-0 right-0 hidden sm:block">
          <TopCurve />
        </div>

        {/* Bottom Curve */}
        <div className="absolute top-[362px] left-0 hidden sm:block">
          <BottomCurve />
        </div>
      </div>
    </div>
  );
};

export default Transform;
 