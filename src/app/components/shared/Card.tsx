import React from "react";
import Image from "next/image";

const Card = () => {
  return (
    <div className="max-w-[230px] shadow-md rounded-lg p-4 flex flex-col items-center text-center bg-white">
      <Image
        src="/Cloud.png"
        alt="Cloud"
        width={230}
        height={160}
        className="rounded-md"
      />

      <h1 className="mt-3 text-lg font-semibold text-black">
        Cloud Phone System
      </h1>

      <p className="mt-2 text-sm text-gray-600">
        More than Just a Regular Phone System
      </p>

      <button className="mt-4 text-blue-600 font-medium hover:underline">
        Learn More
      </button>
    </div>
  );
};

export default Card;
