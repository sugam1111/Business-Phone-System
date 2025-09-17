"use client";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

const Uparrow = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div>
      {isVisible && (
        <div className="max-w-[1224px] mx-auto fixed bottom-40 right-8">
          <button
            className="bg-[#003399] text-white rounded-full w-12 h-12 flex justify-center items-center"
            onClick={scrollToTop}
          >
            <ChevronUp />
          </button>
        </div>
      )}
    </div>
  );
};
export default Uparrow;
