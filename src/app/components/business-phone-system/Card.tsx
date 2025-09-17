import React from 'react'

type CardProps = {
  img: React.ReactNode;
  title: string;
  description: string;
  cardCss?: string;
};

const Card: React.FC<CardProps> = ({ img, title, description, cardCss }) => {
  return (
    <div
      className={`w-full sm:max-w-[500px] md:max-w-[558px] ${cardCss} border border-[#F4F4F4] p-6 sm:p-8 bg-white rounded-[16px] shadow-sm`}
    >
      {img}
      <h1 className="text-xl sm:text-2xl md:text-3xl text-[#31343A] font-medium leading-snug tracking-normal pt-6">
        {title}
      </h1>
      <p className="text-base sm:text-[17px] leading-relaxed text-[#404348] pt-4">
        {description}
      </p>
    </div>
  )
}

export default Card;
