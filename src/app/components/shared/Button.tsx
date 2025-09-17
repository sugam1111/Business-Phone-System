import React from "react";

type ButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

const Button = ({ className, children }: ButtonProps) => {
  return (
    <button
      className={`
        px-4 sm:px-6 lg:px-8
        py-2 sm:py-3
        bg-[#003399]
        text-xs sm:text-sm lg:text-base
        font-medium text-white
        rounded-md
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
