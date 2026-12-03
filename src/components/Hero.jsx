
"use client";

import { motion } from "framer-motion";
import { loginLink } from "../data";

const benefits = [
  "Quick campus pickups",
  "Reliable campus rides",
  "Easy ride booking",
];

export default function Hero() {
  return (
    <section className="relative min-h-[650px] lg:min-h-[720px] flex items-center overflow-hidden bg-white">

      {/* MOBILE BACKGROUND IMAGE */}
      <div className="absolute inset-0 lg:hidden">
        <img
          src="/campus-ride-hero.png"
          alt="Campus Ride vehicle"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#260629]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#260629] via-[#260629]/45 to-[#260629]/20" />
      </div>

      {/* DESKTOP BACKGROUND DECORATION */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#F5EAF6] blur-3xl hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 lg:border-[#4A0E4E]/15 bg-white/10 lg:bg-[#4A0E4E]/5 backdrop-blur-md text-white lg:text-[#4A0E4E] text-xs sm:text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#C8EA80] lg:bg-[#7A3A7D] animate-pulse" />
              Your campus, your ride
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="text-[2.25rem] sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.12] tracking-tight text-white lg:text-[#241225]"
            >
              Campus life moves faster.
              <span className="text-[#D8B4DC] lg:text-[#7A3A7D]">
                {" "}With Campus Ride.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-5 text-sm sm:text-base lg:text-lg leading-7 text-white/85 lg:text-gray-600 max-w-xl mx-auto lg:mx-0"
            >
              Getting around campus just got easier. Book a ride,
              connect with nearby drivers, and get where you need
              to be without the stress.
            </motion.p>

            {/* BENEFITS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-3 mt-7"
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 text-xs sm:text-sm text-white/90 lg:text-gray-600"
                >
                  <span className="w-5 h-5 rounded-full bg-[#C8EA80]/20 lg:bg-[#7A3A7D]/10 flex items-center justify-center text-[#C8EA80] lg:text-[#7A3A7D] text-xs">
                    ✓
                  </span>
                  {benefit}
                </div>
              ))}
            </motion.div>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 mt-9"
            >
              <a
                href={loginLink}
                className="px-7 py-3.5 rounded-full bg-[#4A0E4E] text-white text-sm font-semibold shadow-lg shadow-[#4A0E4E]/20 hover:bg-[#7A3A7D] transition-all duration-300 text-center"
              >
                Get Started
              </a>

              <a
                href="#how-it-works"
                className="px-7 py-3.5 rounded-full border border-white/50 lg:border-[#4A0E4E]/20 text-white lg:text-[#4A0E4E] text-sm font-semibold hover:bg-white/10 lg:hover:bg-[#4A0E4E]/5 transition-all duration-300 text-center"
              >
                How It Works
              </a>
            </motion.div>
          </motion.div>

          {/* DESKTOP IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="absolute w-[480px] h-[480px] rounded-full border border-[#7A3A7D]/10" />
            <div className="absolute w-[390px] h-[390px] rounded-full bg-[#F5EAF6]" />

            <img
              src="/campus-ride-hero.png"
              alt="Campus Ride vehicle"
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_30px_35px_rgba(74,14,78,0.15)]"
            />

            {/* FLOATING CARD */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1 -left-5 z-20 bg-white rounded-2xl shadow-xl p-4"
            >
              <p className="text-xs text-gray-500">Your destination</p>
              <p className="text-sm font-bold text-[#4A0E4E] mt-1">
                Anywhere
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 -right-3 z-20 bg-white rounded-2xl shadow-xl p-4"
            >
              <p className="text-xs text-gray-500">Ready when you are</p>
              <p className="text-sm font-bold text-[#4A0E4E] mt-1">
                Book your ride
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
