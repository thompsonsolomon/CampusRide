
"use client"

import { motion } from "framer-motion"

const reasons = [
  {
    number: "01",
    title: "Made for Campus Life",
    description:
      "Campus Ride is designed around the way students move, making trips between hostels, lecture halls, and other campus locations easier.",
    icon: "🎓",
  },
  {
    number: "02",
    title: "Affordable Everyday Rides",
    description:
      "Get around campus without worrying about expensive transport fares. Enjoy convenient rides at student-friendly prices.",
    icon: "💜",
  },
  {
    number: "03",
    title: "Simple Ride Booking",
    description:
      "No unnecessary stress or endless searching. Request a ride, connect with a driver, and get moving in just a few steps.",
    icon: "📱",
  },
  {
    number: "04",
    title: "A Better Way to Move",
    description:
      "Spend less time figuring out transportation and more time focusing on your classes, activities, and campus experience.",
    icon: "🚗",
  },
]

export default function WhyChoose() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#FAF7FB] py-20 sm:py-24 px-5 sm:px-8"
    >
      {/* Background decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#EEDFEF] blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#F0E6F1] blur-3xl opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-14 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#241225] leading-tight">
            Getting around campus
            <span className="block text-[#7A3A7D]">
              should be easier.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg leading-7 text-gray-600">
            From your hostel to the lecture hall and everywhere in between,
            Campus Ride makes getting around campus more convenient.
          </p>
        </motion.div>

        {/* REASONS GRID */}
        <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.number}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-[#4A0E4E]/10 shadow-[0_8px_30px_rgba(74,14,78,0.04)] hover:shadow-[0_18px_40px_rgba(74,14,78,0.10)] hover:border-[#7A3A7D]/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-7">
                <div className="w-14 h-14 rounded-2xl bg-[#4A0E4E]/5 flex items-center justify-center text-3xl group-hover:bg-[#4A0E4E] group-hover:scale-105 transition-all duration-300">
                  <span className="group-hover:scale-110 transition-transform">
                    {reason.icon}
                  </span>
                </div>

                <span className="text-sm font-bold tracking-widest text-[#7A3A7D]/40">
                  {reason.number}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#241225] mb-3 group-hover:text-[#7A3A7D] transition-colors">
                {reason.title}
              </h3>

              <p className="text-sm sm:text-base text-gray-600 leading-7 max-w-lg">
                {reason.description}
              </p>

              <div className="absolute bottom-0 left-8 right-8 h-[3px] rounded-full bg-[#7A3A7D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-sm sm:text-base text-gray-600">
            Wherever campus takes you,
            <span className="font-bold text-[#4A0E4E]">
              {" "}Campus Ride gets you there.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  )
}
