"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Page() {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio("/static.mp3");
    a.loop = true;
    a.volume = 0.3;
    a.muted = true;
    setAudio(a);

    const handleInteraction = () => {
      a.muted = false;
      a.play().catch((e) => console.log("playback error:", e));
      document.removeEventListener("click", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);

    // 🧹 cleanup when navigating away
    return () => {
      document.removeEventListener("click", handleInteraction);
      a.pause(); // stop audio
      a.currentTime = 0; // reset playback
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center bg-cover bg-center bg-no-repeat">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
        src="/backgroundvideo.mp4"
        autoPlay
        loop
        muted
      />

      <div className="flex flex-col">
        {["GALLERY", "ABOUT", "OTHER"].map((title, i) => (
          <Link key={i} href={`/${title.toLowerCase()}`} className="group">
            <motion.div
              whileHover={{ scale: 1.03, x: 8 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="relative w-[720px] h-[150px] cursor-pointer"
            >
              <Image
                src="https://fazeclan.com/wp-content/uploads/2025/02/Shop-bg.png"
                alt={title}
                width={1200}
                height={600}
                className="object-contain w-full h-full opacity-85 group-hover:opacity-100 transition duration-300"
              />

              <div className="absolute inset-0 flex items-center justify-end pr-20">
                <span className="text-[34px] font-bold tracking-[0.25em] uppercase text-gray-300 group-hover:text-white mix-blend-difference">
                  {title}
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </main>
  );
}
