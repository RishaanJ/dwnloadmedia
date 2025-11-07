"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MenuButton() {
  return (
    <Link href="/products" className="relative inline-block group">
      {/* background image */}
    <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="relative w-[420px] h-[130px] cursor-pointer"
        style={{
            WebkitMaskImage: "url('/Shop-bg.png')",
            maskImage: "url('/Shop-bg.png')",
            WebkitMaskSize: "cover",
            maskSize: "cover",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            backgroundColor: "#202020", // base fill color
        }}
        >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />

        {/* text */}
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[40px] font-bold tracking-widest text-gray-100 group-hover:text-white uppercase">
            SHOP
            </span>
        </div>
    </motion.div>


    </Link>
  );
}
