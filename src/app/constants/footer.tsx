import Australia from "@/components/flags/australia";
import Canada from "@/components/flags/canada";
import France from "@/components/flags/france";
import Swizerland from "@/components/flags/swizerland";
import Uk from "@/components/flags/uk";
import Usa from "@/components/flags/Usa";

export const productList: { text: string }[] = [
    { text: "Cloud Phone System" },
    { text: "Virtual Phone Numbers" },
    { text: "VoIP Phone Services" },
    { text: "Inbound Call Center" },
    { text: "Outbound Call Center" },
    { text: "Port Phone Number" },
  ];
 export const aiProducts: { text: string; commingSoon?: boolean }[] = [
      { text: "AI Business Phone" },
      { text: "AI Call Center" },
      { text: "AI Call Transcription" },
      { text: "AI Call Reports" },
      { text: "Sentiment Analysis" },
      { text: "AI Call Summary" },
      { text: "AI Reply", commingSoon: true },
    ];
  
   export const features: { text: string }[] = [
      { text: "Global Calling" },
      { text: "Local & International SMS" },
      { text: "Voicemail" },
      { text: "Voicemail Transcription" },
      { text: "Call Recording" },
      { text: "Call Forwarding" },
      { text: "Call Notes and Tags" },
      { text: "Call Masking" },
      { text: "IVR" },
      { text: "Call Queue" },
      { text: "Live Call Monitoring" },
      { text: "Power Dialer" },
      { text: "See all features" },
    ];
   export const solutionFor: { text: string }[] = [
      { text: "Financial Services" },
      { text: "Insurance" },
      { text: "Non-Profit" },
      { text: "Education" },
      { text: "Legal/Law Firms" },
      { text: "Hotels" },
      { text: "Retail & E-commerce" },
      { text: "Real Estate" },
      { text: "Restaurants" },
      { text: "BPO Industry" },
      { text: "Construction Industry" },
      { text: "Healthcare" },
      { text: "Dental" },
      { text: "Recruiters & Staffing Agencies" },
      { text: "Tech Companies" },
    ];
   export const company: { text: string }[] = [
      { text: "About Us" },
      { text: "Contact Us" },
      { text: "Pricing and Plans" },
      { text: "Cost & Tariff" },
      { text: "Legal Policies" },
      { text: "What’s New" },
      { text: "Media Kit" },
    ];
   export const integrations: { text: string; commingSoon?: boolean }[] = [
      { text: "LeadHeed" },
      { text: "Pipedrive" },
      { text: "Pabbly Connect" },
      { text: "HubSpot ", commingSoon: true },
      { text: "Salesforce", commingSoon: true },
      { text: "Zapier", commingSoon: true },
    ];
   export const resources: { text: string; commingSoon?: boolean }[] = [
      { text: "Blog" },
      { text: "FAQs" },
      { text: "Support" },
      { text: "Downloads" },
      { text: "Demo" },
      { text: "Customer Reviews" },
      { text: "Partnership", commingSoon: true },
    ];
   export const tools: { text: string }[] = [
      { text: "Number Availability Checker" },
      { text: "Number Portability Checker" },
    ];
   export const comparisions: { text: string }[] = [
      { text: "Calilio vs RingCentral" },
      { text: "Calilio vs 8x8" },
      { text: "Calilio vs Nextiva" },
      { text: "Calilio vs OpenPhone" },
      { text: "Calilio vs Grasshopper" },
      { text: "Calilio vs MightyCall" },
      { text: "Calilio vs JustCall" },
      { text: "Calilio vs Dialpad" },
      { text: "See All Comparisons" },
    ];
  
type COUNTRIES_TYPE = {
  link: string;
  src: string;
  text: string;
};    
export const countryName: { name: string; countries: COUNTRIES_TYPE[] }[] = [
    {
      name: "ASIA",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/hk.svg",
          text: "Hongkong ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/id.svg",
          text: "Indonesia ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/il.svg",
          text: "Israel ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/th.svg",
          text: "Thailand ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/ph.svg",
          text: "Philippines ",
        },
      ],
    },
    {
      name: "AFRICA",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/gh.svg",
          text: "Ghana ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/ke.svg",
          text: "Kenya ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/za.svg",
          text: "South Africa ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/mu.svg",
          text: "Mauritius ",
        },
      ],
    },
    {
      name: "EUROPE",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/at.svg",
          text: "Austria ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/be.svg",
          text: "Belgium ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/hr.svg",
          text: "Croatia ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/dk.svg",
          text: "Denmark ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/fi.svg",
          text: "Finland ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/fr.svg",
          text: "France ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/de.svg",
          text: "Germany ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/gr.svg",
          text: "Greece ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/ie.svg",
          text: "Ireland ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/it.svg",
          text: "Italy ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/pl.svg",
          text: "Poland ",
        },
      ],
    },
    {
      name: "NORTH AMERICA",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/ca.svg",
          text: "Canada ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/us.svg",
          text: "United States of America ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/mx.svg",
          text: "Mexico ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/pa.svg",
          text: "Panama ",
        },
      ],
    },
    {
      name: "AUSTRALIA",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/au.svg",
          text: "Australia ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/nz.svg",
          text: "New Zealand ",
        },
      ],
    },
    {
      name: "SOUTH AMERICA",
      countries: [
        {
          link: "#",
          src: "https://flagcdn.com/ar.svg",
          text: "Argentina ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/br.svg",
          text: "Brazil ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/cl.svg",
          text: "Chile ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/co.svg",
          text: "Colombia ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/ec.svg",
          text: "Ecuador ",
        },
        {
          link: "#",
          src: "https://flagcdn.com/pe.svg",
          text: "Peru ",
        },
      ],
    },
  ];

export const flag: {
    src: string;
    text: string;
    link: string;
    flag: React.ReactNode;
  }[] = [
    {
      link: "#",
      src: "https://flagcdn.com/um.svg",
      text: "US ",
      flag: <Usa />,
    },
    {
      link: "#",
      src: "https://flagcdn.com/ca.svg",
      text: "Canada ",
      flag: <Canada />,
    },
    {
      link: "#",
      src: "https://flagcdn.com/gb.svg",
      text: "UK ",
      flag: <Uk />,
    },
    {
      link: "#",
      src: "https://flagcdn.com/au.svg",
      text: "Australia ",
      flag: <Australia />,
    },
    {
      link: "#",
      src: "https://flagcdn.com/ch.svg",
      text: "Swizerland",
      flag: <Swizerland />,
    },
    {
      link: "#",
      src: "https://flagcdn.com/pl.svg",
      text: "France",
      flag: <France />,
    },
  ];
  
  