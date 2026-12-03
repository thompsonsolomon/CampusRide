
"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up and set up your Campus Ride account to get started.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Book Your Ride",
    description:
      "Enter where you are and choose your destination on campus.",
    icon: "📍",
  },
  {
    number: "03",
    title: "Connect with a Driver",
    description:
      "Get connected with an available driver for your campus trip.",
    icon: "🚗",
  },
  {
    number: "04",
    title: "Enjoy Your Ride",
    description:
      "Meet your driver, complete your trip, and get to your destination.",
    icon: "✨",
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#FAF7FB] py-20 sm:py-24 px-5 sm:px-8"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#EEDFEF] rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F0E6F1] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
      

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#241225] leading-tight">
            Your next ride is just
            <span className="block text-[#7A3A7D]">
              four steps away.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg leading-7 text-gray-600">
            Getting around campus doesn't have to be complicated.
            Here's how Campus Ride makes it easier.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">

          {/* DESKTOP CONNECTOR */}
          <div className="hidden lg:block absolute top-[42px] left-[12%] right-[12%] h-[2px] bg-[#7A3A7D]/15" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              <div className="relative h-full bg-white rounded-3xl p-6 sm:p-7 border border-[#4A0E4E]/10 shadow-[0_8px_30px_rgba(74,14,78,0.04)] hover:shadow-[0_18px_40px_rgba(74,14,78,0.09)] hover:border-[#7A3A7D]/30 transition-all duration-300 text-center group">

                {/* STEP ICON */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative z-10 w-[84px] h-[84px] mx-auto mb-6 rounded-full bg-[#4A0E4E] border-[6px] border-[#F5EAF6] flex items-center justify-center shadow-md"
                >
                  <span className="text-3xl">
                    {step.icon}
                  </span>
                </motion.div>

                {/* STEP NUMBER */}
                <span className="text-xs font-bold tracking-[0.2em] text-[#7A3A7D]">
                  STEP {step.number}
                </span>

                {/* STEP CONTENT */}
                <h3 className="text-lg sm:text-xl font-bold text-[#241225] mt-3 mb-3 group-hover:text-[#7A3A7D] transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 leading-7">
                  {step.description}
                </p>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-8 right-8 h-[3px] rounded-full bg-[#7A3A7D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </div>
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
            It's that simple.
            <span className="font-bold text-[#4A0E4E]">
              {" "}Book your ride and keep campus moving.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  )
}
