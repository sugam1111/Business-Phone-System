"use client";

import React, { useState, ChangeEvent } from "react";
import Image from "next/image";
import Search from "@/app/assets/icons/Search";

interface Country {
  img: React.ReactNode;
  title: string;
  category: string;
}

const FlagImage = ({ src, alt }: { src: string; alt: string }) => (
  <Image
    src={src}
    alt={alt}
    width={24}
    height={18}
    className="w-6 h-auto"
  />
);

const ChooseNumber: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const countryFlagA: Country[] = [
    { img: <FlagImage src="https://flagcdn.com/af.svg" alt="Afghanistan" />, title: "Afghanistan (AF)", category: "Asia" },
    { img: <FlagImage src="https://flagcdn.com/al.svg" alt="Albania" />, title: "Albania (AL)", category: "Europe" },
    { img: <FlagImage src="https://flagcdn.com/dz.svg" alt="Algeria" />, title: "Algeria (DZ)", category: "Africa" },
    { img: <FlagImage src="https://flagcdn.com/ad.svg" alt="Andorra" />, title: "Andorra (AD)", category: "Europe" },
    { img: <FlagImage src="https://flagcdn.com/ao.svg" alt="Angola" />, title: "Angola (AO)", category: "Africa" },
    { img: <FlagImage src="https://flagcdn.com/ar.svg" alt="Argentina" />, title: "Argentina (AR)", category: "South America" },
    { img: <FlagImage src="https://flagcdn.com/am.svg" alt="Armenia" />, title: "Armenia (AM)", category: "Asia" },
    { img: <FlagImage src="https://flagcdn.com/au.svg" alt="Australia" />, title: "Australia (AU)", category: "Oceania" },
  ];

  const countryFlagB: Country[] = [
    { img: <FlagImage src="https://flagcdn.com/bs.svg" alt="Bahamas" />, title: "Bahamas (BS)", category: "North America" },
    { img: <FlagImage src="https://flagcdn.com/bh.svg" alt="Bahrain" />, title: "Bahrain (BH)", category: "Asia" },
    { img: <FlagImage src="https://flagcdn.com/bd.svg" alt="Bangladesh" />, title: "Bangladesh (BD)", category: "Asia" },
    { img: <FlagImage src="https://flagcdn.com/bb.svg" alt="Barbados" />, title: "Barbados (BB)", category: "North America" },
    { img: <FlagImage src="https://flagcdn.com/by.svg" alt="Belarus" />, title: "Belarus (BY)", category: "Europe" },
    { img: <FlagImage src="https://flagcdn.com/be.svg" alt="Belgium" />, title: "Belgium (BE)", category: "Europe" },
    { img: <FlagImage src="https://flagcdn.com/bz.svg" alt="Belize" />, title: "Belize (BZ)", category: "North America" },
    { img: <FlagImage src="https://flagcdn.com/bj.svg" alt="Benin" />, title: "Benin (BJ)", category: "Africa" },
  ];

  const categories: string[] = ["All", "Africa", "Asia", "North America", "Oceania", "South America"];

  const handleCategoryClick = (category: string): void => {
    setSelectedCategory(category);
    setSearchTerm("");
  };

  const handleSearch = (event: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(event.target.value);
  };

  const filterCountries = (countries: Country[]) =>
    countries.filter(
      (country) =>
        (selectedCategory === "All" || country.category === selectedCategory) &&
        country.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="max-w-[1142px] mx-auto p-4">
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`px-4 py-2 text-sm rounded-3xl font-semibold transition ${
              selectedCategory === category
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {category}
          </button>
        ))}
        <div className="relative w-full max-w-xs mt-2 sm:mt-0 sm:ml-2">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search..."
            className="w-full border rounded-full h-10 pl-10 pr-4 text-sm focus:outline-none"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Search />
          </div>
        </div>
      </div>

      <div>
        <h1 className="mb-4 text-lg font-semibold">A</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filterCountries(countryFlagA).length > 0 ? (
            filterCountries(countryFlagA).map((country, index) => (
              <div
                key={index}
                className="flex items-center bg-white p-3 border border-[#F4F4F4] rounded-lg text-black"
              >
                {country.img}
                <p className="text-[17px] font-medium leading-[100%] tracking-[0] pl-3 text-center mt-1">
                  {country.title}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-black col-span-full">
              No countries found
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <h1 className="mb-4 text-lg font-semibold">B</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filterCountries(countryFlagB).length > 0 ? (
            filterCountries(countryFlagB).map((country, index) => (
              <div
                key={index}
                className="flex items-center bg-white p-3 border border-[#F4F4F4] rounded-lg text-black"
              >
                {country.img}
                <p className="text-[17px] font-medium leading-[100%] tracking-[0] pl-3 text-center mt-1">
                  {country.title}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No countries found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChooseNumber;
