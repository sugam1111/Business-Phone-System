"use client";
import Cmd from "@/app/assets/icons/Cmd";
import Genese from "@/app/assets/icons/Genese";
import Intelycore from "@/app/assets/icons/Intelycore";
import Interlock from "@/app/assets/icons/Interlock";
import Polumath from "@/app/assets/icons/Polumath";
import Quotient from "@/app/assets/icons/Quotient";
import Sisphus from "@/app/assets/icons/Sisphus";
import React from "react";
import { motion } from "framer-motion";


const telephonyItems: React.ComponentType[] = [
  Cmd,
  Sisphus,
  Genese,
  Polumath,
  Intelycore,
  Interlock,
  Quotient,
];

export default function Telephony() {
  return (
    <div className=" w-full overflow-hidden pt-[96px] px-4   bg-white">
      <div className="relative max-w-[1118px]   mx-auto">
        <p className="text-[#183CBE] font-semibold text-[12px] text-center">
          Telephony Partner of 1000+ Businesses Worldwide
        </p>

        <div className="relative w-full overflow-hidden mt-[31px] h-[120px]">
          <motion.div
            className="flex gap-12 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {telephonyItems.concat(telephonyItems).map((Icon, i) => (
              <div
                key={i}
                className="mx-8 min-w-[100px] flex justify-center items-center"
              >
                <Icon />
              </div>
            ))}
          </motion.div>
        </div>
        <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10"></div>

        <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
      </div>
    </div>
  );
}
