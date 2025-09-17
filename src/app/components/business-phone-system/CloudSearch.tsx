"use client";


import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import SearchComp from "./SearchComp";
import SearchDetail from "./SearchDetail";
import Search from "@/app/assets/icons/Search";
import Down from "@/app/assets/icons/Down";

type CloudSearchProps = {
  title: string;
  subtitle: string;
};

const CloudSearch: React.FC<CloudSearchProps> = ({ title, subtitle }) => {
  const [downBtn, setDownBtn] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<{
    name: string;
    code: string;
    flag: string;
  }>({
    name: "United States",
    code: "+1",
    flag: "https://flagcdn.com/us.svg",
  });

  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const handleClick = () => {
    setDownBtn((prev) => !prev);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setDownBtn(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className="bg-[#F0F3F9] py-[96px] px-4 lg:px-0">
      <div className="max-w-[807px] mx-auto flex flex-col gap-[14px] text-center">
        <h1 className="text-[#000A1F] font-medium text-[45px] leading-[52.2px] -tracking-[1px]">
          {title}
        </h1>

      
        <p className="max-w-[606px] mx-auto text-[17px] leading-[24.5px] text-[#404348]">
          {subtitle}
        </p>

        <div ref={wrapperRef} className="relative max-w-[660px] w-full mx-auto">
          <div className="flex items-center border-[#E4E4E4CC] shadow-sm rounded-md overflow-hidden bg-white">
            <div className="flex flex-1 items-center justify-between px-4 py-3">
              <div className="flex items-center gap-4 flex-1">
                <Search />
                <div className="flex items-center gap-2 flex-1">
                  <Image
                    src={selectedCountry.flag}
                    alt={`${selectedCountry.name} Flag`}
                    width={23}
                    height={18}
                  />
                  <input
                    type="text"
                    value={`${selectedCountry.code} ${selectedCountry.name}`}
                    readOnly
                    className="w-full outline-none text-[16px] text-[#4A4D53] font-medium bg-transparent"
                  />
                </div>
              </div>

              <button onClick={handleClick} className="p-2">
                <Down />
              </button>
            </div>

            <button className="px-[32px] py-[18px] text-[16px] text-white bg-[#003399]">
              Check
            </button>
          </div>

          {downBtn && (
            <div className="absolute top-full left-10 mt-2 w-full z-10">
              <SearchComp
                onSelect={(country) => {
                  setSelectedCountry(country);
                  setDownBtn(false);
                }}
              />
            </div>
          )}
        </div>

        <SearchDetail />

        <p className="max-w-[660px] mx-auto text-xs text-[#4A4D53] leading-[16px]">
          Some phone numbers may not be available through this search, as they are not
          generally offered to customers. These numbers are available on order request.
          Please{" "}
          <span className="text-[#003399] cursor-pointer">contact support</span> to
          request them.
        </p>
      </div>
    </div>
  );
};

export default CloudSearch;
