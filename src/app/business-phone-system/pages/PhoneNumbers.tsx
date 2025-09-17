"use client"
import React, { useState } from "react"
import Image from "next/image"
import Down from "@/app/assets/icons/Down"

interface TopCountry {
  code: string
  name: string
  label: string
}

interface Region {
  name: string
  countries: { code: string; name: string }[]
}

const topCountries: TopCountry[] = [
  { code: "us", name: "US", label: "Phone Number" },
  { code: "ca", name: "Canada", label: "Phone Number" },
  { code: "gb", name: "UK", label: "Phone Number" },
  { code: "au", name: "Australia", label: "Phone Number" },
  { code: "ch", name: "Switzerland", label: "Phone Number" },
  { code: "pl", name: "Poland", label: "Phone Number" },
]

const regions: Region[] = [
  {
    name: "ASIA",
    countries: [
      { code: "hk", name: "Hong Kong" },
      { code: "id", name: "Indonesia" },
      { code: "il", name: "Israel" },
      { code: "th", name: "Thailand" },
      { code: "ph", name: "Philippines" },
    ],
  },
  {
    name: "AFRICA",
    countries: [
      { code: "gh", name: "Ghana" },
      { code: "ke", name: "Kenya" },
      { code: "za", name: "South Africa" },
      { code: "mu", name: "Mauritius" },
    ],
  },
  {
    name: "EUROPE",
    countries: [
      { code: "at", name: "Austria" },
      { code: "be", name: "Belgium" },
      { code: "hr", name: "Croatia" },
      { code: "dk", name: "Denmark" },
      { code: "fi", name: "Finland" },
      { code: "fr", name: "France" },
    ],
  },
  {
    name: "NORTH AMERICA",
    countries: [
      { code: "ca", name: "Canada" },
      { code: "us", name: "United States of America" },
      { code: "mx", name: "Mexico" },
      { code: "pa", name: "Panama" },
    ],
  },
  {
    name: "AUSTRALIA",
    countries: [
      { code: "au", name: "Australia" },
      { code: "nz", name: "New Zealand" },
    ],
  },
  {
    name: "SOUTH AMERICA",
    countries: [
      { code: "ar", name: "Argentina" },
      { code: "br", name: "Brazil" },
      { code: "cl", name: "Chile" },
    ],
  },
]

const PhoneNumbers: React.FC = () => {
  const [seeAll, setSeeAll] = useState(false)

  return (
    <section className="max-w-[1224px] mx-auto py-10 px-4">
      <div className="mb-6 text-center">
        <p className="text-[#003399] text-xs font-semibold tracking-widest mb-2">
          PHONE NUMBERS
        </p>
        <h1 className="font-outfit text-[28px] md:text-[45px] font-medium text-[#1A202C] leading-[1.2] tracking-tight">
          Get International Phone Numbers
        </h1>
      </div>

      <div className="flex flex-col justify-center gap-4 mb-8 md:hidden">
        {topCountries.map(({ code, name, label }) => (
          <div
            key={code}
            className="flex justify-center items-center gap-3 w-full rounded-lg hover:shadow-md transition py-2"
          >
            <Image
              src={`https://flagcdn.com/${code}.svg`}
              alt={name}
              width={42}
              height={32}
              className="object-cover"
            />
            <div className="text-left">
              <p className="text-[#404348] text-base">{name}</p>
              <p className="text-sm text-[#404348]">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden md:block">
        <div className="flex flex-wrap gap-[56px] mb-8">
          {topCountries.map(({ code, name, label }) => (
            <div
              key={code}
              className="flex items-center gap-3 max-w-[178px] rounded-lg hover:shadow-md transition"
            >
              <Image
                src={`https://flagcdn.com/${code}.svg`}
                alt={name}
                width={42}
                height={32}
                className="object-cover"
              />
              <div className="text-left">
                <p className="text-[#404348] text-base">{name}</p>
                <p className="text-sm text-[#404348]">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {regions.map((region) => (
            <div key={region.name}>
              <h3 className="font-semibold text-[#1A202C] mb-3 text-sm uppercase">
                {region.name}
              </h3>
              <ul className="space-y-2">
                {(seeAll ? region.countries : region.countries.slice(0, 5)).map(
                  ({ code, name }) => (
                    <li key={code} className="flex items-center gap-2">
                      <Image
                        src={`https://flagcdn.com/${code}.svg`}
                        alt={name}
                        width={22}
                        height={16}
                        className="object-cover"
                      />
                      <span className="text-[#404348] text-sm">{name}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="relative">
          <hr className="border-0 h-px bg-[#EDEEEF] my-6" />
          <div
            onClick={() => setSeeAll(!seeAll)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-[6px] w-[171px] h-[32px] rounded-full border border-[#EDEEEF] cursor-pointer hover:shadow-md transition bg-white"
          >
            <h1 className="font-outfit font-semibold text-xs leading-[100%] tracking-[0.06em] uppercase text-[#1A202C]">
              {seeAll ? "SHOW LESS" : "SEE ALL COUNTRY"}
            </h1>
            <Down />
          </div>
        </div>
      </div>
    </section>
  )
}

export default PhoneNumbers
