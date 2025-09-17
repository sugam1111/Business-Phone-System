import CurveFour from "@/app/assets/icons/CurveFour";
import Four from "@/app/assets/icons/Four";
import One from "@/app/assets/icons/One";
import Three from "@/app/assets/icons/Three";
import Two from "@/app/assets/icons/Two.";
import Card from "@/app/components/business-phone-system/Card";
import React from "react";
 

const TypesOfBusiness = () => {
  const cardsData = [
    {
      img: <One />,
      title: "Local Phone Numbers",
      description:
        "Local Phone Numbers are telephone numbers associated with a specific geographic area, defined by an area code. For businesses, having a local number builds trust and credibility with customers in a specific city or region. It also helps attract local leads and gives your company a local presence, even if you're operating remotely elsewhere.",
    },
    {
      img: <Two />,
      title: "Mobile Phone Numbers",
      description:
        "Mobile Phone Numbers are phone numbers assigned to mobile devices that can be used anywhere within a carrier’s coverage area. Businesses often use mobile numbers for on-the-go communication, sales reps, or remote teams. They offer flexibility and accessibility, ensuring that important calls or messages aren’t missed outside of office hours.",
    },
  ];

  return (
    <div className="bg-[#F9FAFB]">
      <div className="my-[96px] max-w-[1140px] mx-auto py-[96px] px-4 md:px-6 xl:px-0">
        <h1 className="text-center text-[#000A1F] my-5 font-medium text-[32px] sm:text-[40px] lg:text-[45px] leading-[120%] -tracking-[1px]">
          Types of Business Phone System
        </h1>

        <div className="mt-[48px] w-fit mx-auto flex flex-col justify-center gap-6 lg:flex-row lg:justify-between bg-no-repeat md:bg-[url('/BgCurve.png')]">
          {cardsData.map((card, index) => (
            <Card
              key={index}
              img={card.img}
              title={card.title}
              description={card.description}
              cardCss=""
            />
          ))}
        </div>

        {/* Second Row */}
        <div className="mt-10 w-fit mx-auto grid gap-6 lg:grid-cols-2">
          <Card
            img={<Three />}
            title="Toll-Free Phone Numbers"
            description="Toll-Free Phone Numbers are telephone numbers that allow callers to reach a business or individual without incurring charges. They are ideal for customer service, support hotlines, and national campaigns, making it easy for customers to get in touch without worrying about long-distance fees. A toll-free number also enhances your brand’s professionalism and national reach."
            cardCss=""
          />
          <div className="relative">
            <Card
              img={<Four />}
              title="Vanity Phone Numbers"
              description="Vanity Phone Numbers are customized phone numbers that spell out a word, phrase, or brand name using the telephone keypad. From a marketing standpoint, vanity numbers improve recall and reinforce brand identity—making them valuable for advertising, promotions, and customer engagement. They signal a polished, customer-focused brand image and are often easier to remember than numeric alternatives."
              cardCss=""
            />
            <div className="absolute top-0 right-0 hidden lg:block">
              <CurveFour />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypesOfBusiness;
