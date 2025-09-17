'use client';
import React, { useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import Logo from "../../assets/icons/Logo";
import Down from "../../assets/icons/Down";
import Phone from "@/app/assets/icons/Phone";
import Music from "@/app/assets/icons/Music";
import Emergency from "@/app/assets/icons/Emergency";
import Order from "@/app/assets/icons/Order";



type Card = {
  img: string;
  title: string;
  desc?: string;
};

type Submenu = Record<string, string[]>;

type DropdownItem = {
  label: string;
  image: ReactNode;
  card: Card;
  submenu?: Submenu;
  path?: string;
};

type ResourceSection = Record<string, string[]>;

type ResourceBlog = {
  img: string;
  title: string;
  desc: string;
  link: string;
  allArticles: string;
};

type ResourceDropdown = {
  sections: ResourceSection;
  blog: ResourceBlog;
};

type NavItem =
  | {
      label: string;
      dropdown: DropdownItem[];
      type?: "default";
    }
  | {
      label: string;
      dropdown: ResourceDropdown[];
      type: "grid";
    }
  | {
      label: string;
      dropdown: [];
      type?: "default";
    };

const navItems: NavItem[] = [
  {
    label: "Products",
    dropdown: [
      {
        label: "Cloud Phone System",
        image: <Phone />,
        card: {
          img: "/Cloud.png",
          title: "Cloud Phone System",
          desc: "More than Just a Regular Phone System",
        },
        path: "/cloud-phone-system",
        submenu: {
          "Voicemail & Messaging": [
            "Voicemail",
            "Voicemail Transcription",
            "Voicemails to Email",
            "SMS Filter",
          ],
          "Privacy & Spam Control": [
            "Call Blocking",
            "Call Filtering",
            "Call Masking",
            "Call Screening",
          ],
          "Records & History": [
            "Call History",
            "Call Notes and Tags",
            "Call Recording",
            "SMS History",
          ],
          "Explore": ["Explore all features →"],
        },
      },
      {
        label: "Business Phone System",
        image: <Music />,
        card: {
          img: "/Business.png",
          title: "Business Phone System",
          desc: "",
        },
        path: "/business-phone-system",
        submenu: {
          "Call Management & Routing": [
            "Call Forwarding",
            "Call Queue",
            "Interactive Voice Response (IVR)",
            "Call Transfer",
            "Do Not Disturb",
          ],
          "Team Collaboration": [
            "Internal Messages",
            "Number Sharing",
            "Business Hours",
            "Multiple Agents/Agent Groups",
            "Unified Callbox",
          ],
          "Automation": [
            "Power Dialer",
            "Call Reminder",
            "Call Parking",
            "Canned Response",
            "Automatic Call Distribution",
          ],
        },
      },
      {
        label: "AI Call Center Software",
        image: <Emergency />,
        card: {
          img: "/AiCall.png",
          title: "AI Call Center Software",
          desc: "",
        },
        path: "/ai-call-center-software",
        submenu: {
          "AI-Powered Intelligence": [
            "AI Call Transcription",
            "AI-Powered Call Summary",
            "AI-Powered Call Reports",
            "Call Sentiment Analysis",
          ],
          "Agent Monitoring": [
            "Call Monitoring",
            "Monitor Agent Performance",
            "Member ROI",
            "Member Rating",
          ],
          "Real-Time Analysis": [
            "Realtime Dashboard",
            "Call Listening",
            "Call Whispering",
            "Call Barging",
          ],
        },
      },
      {
        label: "VoIP Phone Services",
        image: <Order />,
        card: {
          img: "/VoIP.png",
          title: "VoIP Phone Services",
          desc: "Advanced Communication Solutions",
        },
        path: "/voip-phone-services",
        submenu: {
          Calling: [
            "Web Dialer",
            "Conference Call",
            "Click to Call",
            "VoIP Traffic by Country",
          ],
          "Global Access": [
            "International Numbers",
            "Number Sharing",
            "Unified Callbox",
            "Internal Messaging",
          ],
          Customization: [
            "Call on Hold Music",
            "Custom Voicemail Greetings",
            "Custom Caller ID",
            "Auto Attendant Menu",
          ],
        },
      },
    ],
  },
  {
    label: "Solutions",
    dropdown: [
      {
        label: "For Business Telephony",
        image: <Phone />,
        card: {
          img: "/Telephony.png",
          title: "Solutions for Business Telephony",
          desc: "Learn more about Business Telephony",
        },
        path: "/solutions/business-telephony",
        submenu: {
          "Professional Services": [
            "Finance",
            "Insurance",
            "Non-Profit",
            "Government",
            "Law Firm",
            "Education",
          ],
          "Customer-Facing Industries": [
            "Restaurants",
            "Healthcare",
            "Dental Clinics",
            "Real Estate",
            "Hospitality/Hotels",
            "Retail & E-commerce",
          ],
          "Industry-Specific Solutions": [
            "Automotive",
            "Transport & Logistics",
            "Marketing Agencies",
            "Tech Companies",
            "Manufacturing",
            "BPO Industry",
          ],
        },
      },
    ],
  },
  {
    label: "Resources",
    type: "grid",
    dropdown: [
      {
        sections: {
          Company: ["About", "Contact"],
          "Help Center": ["Support", "FAQ"],
          "Free Tools": ["Phone Number Availability Checker"],
          Downloads: ["App Store", "Play Store", "Browser Extension"],
        },
        blog: {
          img: "/Blog.png",
          title: "How to Port a US Phone Number for Free?",
          desc: "Looking to switch your US phone number to a different provider?",
          link: "Learn More →",
          allArticles: "All Articles →",
        },
      },
    ],
  },
  { label: "Pricing", dropdown: [], type: "default" },
];

const Navbar: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState<string>("Cloud Phone System");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeProductData = (
    navItems
      .filter((nav): nav is Extract<NavItem, { dropdown: DropdownItem[] }> =>
        Array.isArray(nav.dropdown) && nav.dropdown.length > 0 && "card" in nav.dropdown[0]
      )
      .flatMap((nav) => nav.dropdown)
      .find((d) => d.label === activeProduct) ?? null
  );

  return (
    <div className="sticky top-0 z-50 bg-white w-full border-b border-[#EDEEEF]">
      <div className="max-w-[1240px] mx-auto py-4 px-2 flex justify-between sm:justify-around xl:justify-between items-center">
      
        <div className="w-[124px]">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6 relative">
          {navItems.map((item, index) => (
            <div key={index} className="relative group">
              <div className="flex items-center gap-1.5 text-sm font-medium text-[#000A1F] hover:text-[#003399] cursor-pointer">
                {item.label}
                {item.dropdown.length > 0 && <Down />}
              </div>
              {item.dropdown.length > 0 && (
                <div className="fixed left-0 right-0 top-[64px] bg-white border-t border-[#F1F2F4] shadow-[0_12px_30px_rgba(0,0,0,0.08)] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="mx-auto max-w-[1224px] px-4 py-5">
                    {"type" in item && item.type === "grid" ? (
                      <div className="flex justify-between gap-2 pr-20">
                        <div className="grid grid-cols-4 gap-2 pl-20 flex-1">
                          {Object.entries(item.dropdown[0].sections).map(([section, links], idx) => (
                            <div key={idx}>
                              <h4 className="text-[11px] font-semibold tracking-wide text-gray-500 mb-2 uppercase">{section}</h4>
                              <ul className="space-y-1">
                                {links.map((link, i) => (
                                  <li key={i} className="text-sm leading-6 text-[#000A1F] hover:text-[#003399] cursor-pointer">{link}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="w-[280px]">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase">From the Blog</h4>
                            <span className="text-blue-600 text-sm font-medium cursor-pointer">{item.dropdown[0].blog.allArticles}</span>
                          </div>
                          <Image src={item.dropdown[0].blog.img} alt={item.dropdown[0].blog.title} width={280} height={150} className="rounded-md" />
                          <h1 className="mt-3 text-base font-semibold text-black">{item.dropdown[0].blog.title}</h1>
                          <p className="mt-1 text-sm text-gray-600">{item.dropdown[0].blog.desc}</p>
                          <button className="mt-2 text-blue-600 font-medium hover:underline">{item.dropdown[0].blog.link}</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex">
                        <div className="w-[280px] border-r pr-4 flex flex-col gap-1.5">
                          {(item as Extract<NavItem, { dropdown: DropdownItem[] }>).dropdown.map((entry, subIdx) => (
                            <Link key={subIdx} href={entry.path ?? "#"} onMouseEnter={() => setActiveProduct(entry.label)} className={`flex items-center gap-2 px-3 py-2 rounded text-sm font-medium leading-6 ${activeProduct === entry.label ? "text-[#003399] bg-gray-50" : "text-[#000A1F] hover:text-[#003399] hover:bg-gray-50"}`}>
                              {entry.image}
                              {entry.label}
                            </Link>
                          ))}
                        </div>
                        <div className="flex-1 pl-4 flex gap-6">
                          {activeProductData?.submenu && (
                            <div className="flex-1">
                              <div className="grid grid-cols-3 gap-8 ">
                                {Object.entries(activeProductData.submenu).map(([section, links], secIdx) => (
                                  <div key={secIdx}>
                                    {section !== "Explore" ? (
                                      <>
                                        <h4 className="text-[11px] font-semibold tracking-wide text-gray-500 mb-2 uppercase">{section}</h4>
                                        <ul className="space-y-1">
                                          {links.map((link, i) => (
                                            <li key={i} className="text-sm leading-6 text-[#000A1F] hover:text-[#003399] cursor-pointer">{link}</li>
                                          ))}
                                        </ul>
                                      </>
                                    ) : (
                                      <ul>
                                        {links.map((link, i) => (
                                          <li key={i} className="mt-3">
                                            <a href="#" className="font-semibold text-blue-600 text-[13px] flex items-center gap-1 hover:underline">{link}</a>
                                            <p className="text-gray-400 text-[12px] leading-[16px]">Discover More Tools to Enhance Communication</p>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {activeProductData?.card && (
                            <div className="w-[230px] shadow-md rounded-lg p-4 flex flex-col items-center text-center bg-white">
                              <Image src={activeProductData.card.img} alt={activeProductData.card.title} width={230} height={160} className="rounded-md" />
                              <h1 className="mt-3 text-lg font-semibold text-black">{activeProductData.card.title}</h1>
                              {activeProductData.card.desc && <p className="mt-2 text-sm text-gray-600">{activeProductData.card.desc}</p>}
                              <button className="mt-4 text-blue-600 font-medium hover:underline">Learn More</button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex gap-4">
          <button className="font-medium px-[14px] py-[7px] rounded-lg border border-[#EDEEEF] text-[#003399] text-[16px]">Book a demo</button>
          <button className="font-medium px-[14px] py-[7px] rounded-lg border border-[#EDEEEF] bg-[#003399] text-white text-[16px]">Sign Up</button>
        </div>

        <div className="lg:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2">
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-[#000A1F]">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-[#000A1F]">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden px-4 pb-4 space-y-2">
          {navItems.map((item, idx) => (
            <div key={idx} className="text-sm font-medium text-[#000A1F] hover:text-[#003399] cursor-pointer">{item.label}</div>
          ))}
          <button className="w-full mt-2 font-medium px-[14px] py-[7px] rounded-lg border border-[#EDEEEF] text-[#003399] text-[16px]">Book a demo</button>
          <button className="w-full mt-2 font-medium px-[14px] py-[7px] rounded-lg border border-[#EDEEEF] bg-[#003399] text-white text-[16px]">Sign Up</button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
