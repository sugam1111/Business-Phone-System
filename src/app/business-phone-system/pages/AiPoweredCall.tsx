"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

type ReportFeature = {
  title: string;
  description: string;
};

const reportFeatures: ReportFeature[] = [
  {
    title: "Call Transcription",
    description:
      "Convert calls into text for detailed records and quick reference. Helps in maintaining compliance and easy searchability.",
  },
  {
    title: "Call Summaries",
    description:
      "Get concise summaries of each call, highlighting the key points, decisions, and action items discussed.",
  },
  {
    title: "Sentiment Analysis",
    description:
      "Automatically analyze customer emotions during calls to understand satisfaction, detect frustration, and improve service quality.",
  },
  {
    title: "Reason for Call",
    description:
      "Categorize calls based on their purpose — whether it’s support, sales, inquiry, or feedback — for better reporting and trend analysis.",
  },
  {
    title: "Call Outcomes",
    description:
      "Track the results of every call, such as resolved, follow-up required, or escalated, to measure effectiveness and agent performance.",
  },
];

const AiPoweredCall: React.FC = () => {
  const [activeTitle, setActiveTitle] = useState<string>("Call Transcription");
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  const handleClick = (title: string) => {
    setActiveTitle((prev) => (prev === title ? "" : title));
  };

  useEffect(() => {
    if (activeTitle && titleRefs.current.length > 0) {
      const activeIndex = reportFeatures.findIndex(
        (item) => item.title === activeTitle
      );

      if (activeIndex !== -1 && titleRefs.current[activeIndex]) {
        const titleElement = titleRefs.current[activeIndex];
        const topOffset = titleElement.offsetTop;
        const sidebarLine =
          document.querySelector<HTMLDivElement>(".sidebar-line");

        if (sidebarLine) {
          sidebarLine.style.top = `${topOffset}px`;
        }
      }
    }
  }, [activeTitle]);

  return (
    <div className="relative overflow-hidden pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1140px]  mx-auto flex flex-col lg:flex-row  md:justify-between gap-8 lg:gap-12">
        <div className="relative flex justify-center lg:flex-shrink-0">
          <Image
            src="/AI-Powered-call.png"
            alt="AI-powered Call Reports"
            width={555}
            height={559}
            className="  h-auto object-contain"
            priority
          />
        </div>

        <div className="flex-1 justify-center items-center max-w-[482px]  lg:mt-0">
          <div className="max-w-[482px] py-[96px]  ">
            <h1 className="text-[#000A1F] text-[26px] sm:text-[32px] md:text-[38px] lg:text-[42px] font-medium leading-[1.2] tracking-[-1px] font-outfit">
              AI-powered Call Reports for Quick and Informed Office Decisions
            </h1>
            <p className="text-[#404348] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.6] font-outfit">
              Calilio provides an AI-powered call report as the call ends. The
              call insights help you track performance and identify trends to
              make smarter business decisions. No need to sort through call logs
              manually.
            </p>
          </div>

          <div className="relative max-w-[482px] border-l-4 sm:border-l-8 px-4 sm:px-6 lg:px-8 border-gray-400 mt-6">
            {reportFeatures.map((feature, index) => (
              <React.Fragment key={feature.title}>
                <h3
                  ref={(el) => {
                    titleRefs.current[index] = el;
                  }}
                  onClick={() => handleClick(feature.title)}
                  className={`cursor-pointer text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] font-semibold leading-[1.3] font-outfit ${
                    activeTitle === feature.title
                      ? "text-blue-600"
                      : "text-black"
                  }`}
                >
                  {feature.title}
                </h3>

                {activeTitle === feature.title && (
                  <p className="text-[#404348] text-[14px] sm:text-[15px] md:text-[16px] leading-[1.6] font-outfit mt-2">
                    {feature.description}
                  </p>
                )}

                <hr className="border-t border-[#E1E5E8] my-4" />
              </React.Fragment>
            ))}

            <div className="sidebar-line absolute -left-[4px] sm:-left-[6px] lg:-left-[8px] bg-blue-500 w-1 sm:w-1.5 lg:w-2 h-20 transition-all duration-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiPoweredCall;
