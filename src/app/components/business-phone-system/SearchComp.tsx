"use client";

import React, { useState } from "react";
import Image from "next/image";
import Search from "@/app/assets/icons/Search";

type Country = { name: string; code: string; flag: string };

type Props = {
  onSelect: (country: Country) => void;
};

const countries: Country[] = [
  { name: "USA", code: "+122", flag: "https://flagcdn.com/us.svg" },
  { name: "India", code: "+91", flag: "https://flagcdn.com/in.svg" },
  { name: "United Kingdom", code: "+44", flag: "https://flagcdn.com/gb.svg" },
  { name: "Canada", code: "+1", flag: "https://flagcdn.com/ca.svg" },
  { name: "Nepal", code: "+977", flag: "https://flagcdn.com/np.svg" },
  { name: "Australia", code: "+61", flag: "https://flagcdn.com/au.svg" },
];

const SearchComp: React.FC<Props> = ({ onSelect }) => {
  const [search, setSearch] = useState("");

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className=" max-w-[500px]  border-[#E4E4E4CC] rounded-lg overflow-hidden bg-white shadow-md">
      <div className="flex items-center gap-2 p-3  border-[#E4E4E4CC] shadow-sm  bg-white">
        <Search />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search country"
          className="w-full text-sm border-0 outline-none focus:ring-0 bg-transparent text-black placeholder-gray-400"
        />
      </div>

      <div className="flex flex-col max-h-[200px] overflow-y-scroll">
        {filtered
          .sort((a, b) => a.name.localeCompare(b.name)) 
          .map((country, index) => (
            <div
              key={index}
              onClick={() => onSelect(country)}
              className="flex items-center gap-3 p-3 hover:bg-amber-50 cursor-pointer"
            >
              <Image
                src={country.flag}
                alt={`${country.name} Flag`}
                width={23}
                height={18}
              />
              <span className="text-sm text-black">
                {country.name} ({country.code})
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};

export default SearchComp;
