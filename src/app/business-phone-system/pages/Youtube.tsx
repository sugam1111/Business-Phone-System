import React, { FC } from "react";

const Youtube: FC = () => {
  return (
    <div className="max-w-[1144px] mx-auto px-4">
      <h1 className="mb-12 text-black mx-auto max-w-[604px] text-center font-medium text-2xl md:text-4xl leading-snug font-outfit">
        Get Value-packed AI Call Center Software in{" "}
        <span className="text-[#183CBE]">Over 100 Countries</span>
      </h1>

      <div className="relative pb-[56.25%] h-0 rounded-[20px] overflow-hidden">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-[20px]"
          src="https://www.youtube.com/embed/p-TvB6ppodE" 
          title="YouTube video player"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default Youtube;
