"use client";

import { useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollLock } from "@/lib/scroll-lock";
import { SPLASH_SEEN_KEY, startSplash, useSplashPhase } from "@/lib/splash";

const playfair = Playfair_Display({ subsets: ["vietnamese"], display: "swap" });

const PETALS = [
  { src: "/hana_01.png", size: 300, width: "w-[150px] lg:w-[220px] xl:w-[300px]", fromY: 0, toY: "-300px", rotate: 0, delay: 5 },
  { src: "/hana_01.png", size: 150, width: "w-18.75 lg:w-27.5 xl:w-37.5", fromY: "100px", toY: "100px", rotate: 0, delay: 6.1 },
  { src: "/hana_02.png", size: 100, width: "w-12.5 lg:w-18.75 xl:w-25", fromY: "100px", toY: "0", rotate: 0, delay: 5.5 },
  { src: "/hana_02.png", size: 180, width: "w-22.5 lg:w-33.75 xl:w-45", fromY: "400px", toY: "100px", rotate: 0, delay: 5.5 },
  { src: "/hana_02.png", size: 200, width: "w-25 lg:w-37.5 xl:w-50", fromY: 0, toY: "-200px", rotate: 0, delay: 5.7 },
  { src: "/hana_02.png", size: 100, width: "w-12.5 lg:w-18.75 xl:w-25", fromY: 0, toY: "-200px", rotate: 0, delay: 5.1 },
  { src: "/hana_02.png", size: 100, width: "w-12.5 lg:w-18.75 xl:w-25", fromY: 0, toY: "-200px", rotate: 0, delay: 6.3 },
  { src: "/hana_03.png", size: 230, width: "w-27.5 lg:w-45 xl:w-57.5", fromY: 0, toY: "-200px", rotate: 30, delay: 5.3 },
  { src: "/hana_03.png", size: 220, width: "w-25 lg:w-40 xl:w-55", fromY: 0, toY: "-200px", rotate: 0, delay: 6 },
  { src: "/hana_03.png", size: 120, width: "w-15 lg:w-22.5 xl:w-30", fromY: "100px", toY: "0", rotate: 0, delay: 6.5 },
  { src: "/hana_04.png", size: 180, width: "w-22.5 lg:w-33.75 xl:w-45", fromY: "400px", toY: "100px", rotate: 0, delay: 5.2 },
  { src: "/hana_04.png", size: 200, width: "w-25 lg:w-37.5 xl:w-50", fromY: 0, toY: "-100px", rotate: 0, delay: 5.7 },
];

export default function Splash() {
  const done = useSplashPhase() === "done";

  useEffect(startSplash, []);
  useScrollLock(!done);

  if (done) return null;

  return (
    <div className="splash h-screen w-full select-none pointer-events-none fixed inset-0 overflow-hidden z-5000">
      {/* Runs before first paint, so a visitor who already saw the splash gets no flash of it. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${SPLASH_SEEN_KEY}")==="1")document.documentElement.dataset.splash="seen"}catch(e){}`,
        }}
      />
      <div className="fixed inset-0 h-full w-full flex flex-col justify-center items-start translate-x-[-50vw] lg:translate-x-[-35vw] xl:translate-x-[-20vw] z-6000">
        {PETALS.map((petal, i) => (
          <motion.div
            key={i}
            initial={{ x: 0, y: petal.fromY, rotate: petal.rotate }}
            animate={{ x: "150vw", y: petal.toY, rotate: 180 }}
            transition={{ duration: 2, delay: petal.delay, ease: "easeIn" }}
            className="fixed"
          >
            <Image src={petal.src} alt="sakura flower petal" width={petal.size} height={petal.size} className={`${petal.width} h-auto`} />
          </motion.div>
        ))}
      </div>
      <motion.div
        animate={{ opacity: 0 }}
        transition={{ duration: 2, delay: 5 }}
        className={`${playfair.className} fixed inset-0 flex flex-col justify-center items-center h-screen w-screen lg:text-xl xl:text-3xl gap-2 xl:gap-4 text-center px-4 text-slate-800 z-5001`}
      >
        <motion.p
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 5, delay: 1 }}
          className="will-change-transform"
        >
          Light Novel cất giấu nhiều điều <strong className="text-red-500">hơn</strong> bạn nghĩ...
        </motion.p>
        <motion.p
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 5, delay: 2.5 }}
          className="will-change-transform"
        >
          Bạn thực sự đã <strong className="text-blue-500">hiểu hết</strong> những gì tác giả muốn truyền tải qua những trang sách?
        </motion.p>
      </motion.div>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, delay: 7 }}
        className="w-full h-full bg-white"
      />
    </div>
  );
}
