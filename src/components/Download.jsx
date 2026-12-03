
"use client"

import { motion } from "framer-motion"
import { WebAppLink } from "../data"

export default function Download() {
  const handleLaunchApp = () => {
    window.open(
      WebAppLink,
      "_blank",
      "noopener,noreferrer"
    )
  }

  return (
    <section
      id="download"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-[#4A0E4E] px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-20"
        >
          {/* Background decorations */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-[450px] w-[450px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#7A3A7D]/40 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#7A3A7D]/30 blur-3xl" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl">

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white"
            >
              <span className="h-2 w-2 rounded-full bg-[#C8EA80]" />
              YOUR CAMPUS. YOUR RIDE.
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Ready to move around
              <span className="mt-2 block text-[#D8B4DC]">
                campus differently?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              Your next campus journey is just a few clicks away.
              Open Campus Ride, connect with a driver, and make getting
              around campus easier.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLaunchApp}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-[#4A0E4E] shadow-xl shadow-black/10 transition-colors hover:bg-[#F5EAF6] sm:px-10 sm:py-5"
            >
              Launch Campus Ride

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-6 text-sm text-white/50"
            >
              No downloads needed. Start your journey on the web.
            </motion.p>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
