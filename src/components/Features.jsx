
"use client"

import { motion } from "framer-motion"

const features = [
  {
    icon: "⚡",
    title: "Easy Ride Requests",
    description:
      "Request a ride whenever you need one. Getting transportation around campus becomes simpler and more convenient.",
  },
  {
    icon: "📍",
    title: "Campus-Based Pickups",
    description:
      "Choose your pickup point and destination within your campus for a smoother ride-booking experience.",
  },
  {
    icon: "🚗",
    title: "Connect with Drivers",
    description:
      "Find available drivers around your campus and connect with them for your transportation needs.",
  },
  {
    icon: "💳",
    title: "Convenient Payments",
    description:
      "Enjoy a straightforward payment experience with options designed to make paying for your rides easier.",
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-white py-20 sm:py-24 px-5 sm:px-8"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#F5EAF6] rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#F5EAF6] rounded-full blur-3xl opacity-50 pointer-events-none" />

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
            Everything you need for
            <span className="block text-[#7A3A7D]">
              easier campus rides.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg leading-7 text-gray-600 max-w-xl mx-auto">
            From finding a ride to reaching your destination,
            Campus Ride makes everyday campus transportation
            easier to navigate.
          </p>
        </motion.div>

        {/* FEATURES GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8 }}
              className="group relative bg-[#FAF7FB] rounded-3xl p-6 sm:p-7 border border-[#4A0E4E]/10 hover:border-[#7A3A7D]/30 hover:shadow-[0_18px_40px_rgba(74,14,78,0.09)] transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#4A0E4E]/10 flex items-center justify-center text-3xl shadow-sm group-hover:bg-[#4A0E4E] group-hover:scale-105 transition-all duration-300">
                <span className="group-hover:scale-110 transition-transform">
                  {feature.icon}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-[#241225] mt-7 mb-3 group-hover:text-[#7A3A7D] transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {feature.description}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-7 right-7 h-[3px] rounded-full bg-[#7A3A7D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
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
            Less transportation stress.
            <span className="font-bold text-[#4A0E4E]">
              {" "}More time for campus life.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  )
}
