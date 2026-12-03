
"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { loginLink, SignINLink } from "../data"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Why Campus Ride", href: "#why-us" },
  { label: "Download", href: "#download" },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-[#4A0E4E]/[0.07] shadow-[0_4px_30px_rgba(74,14,78,0.04)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="h-[76px] flex items-center justify-between">

          {/* BRAND */}
          <motion.a
            href="/"
            whileHover={{ scale: 1.025 }}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/logo1.png"
                alt="Campus Ride"
                className="w-[90%] h-[100%] object-contain block"
              />
            </div>

            <div className="flex flex-col leading-none gap-1">
              <span className="text-[#4A0E4E] font-extrabold text-[21px] tracking-[-0.8px]">
                Campus<span className="font-medium">Ride</span>
              </span>
              <span className="text-[#7A3A7D] text-[9px] font-bold tracking-[2.3px] uppercase">
                Move with ease
              </span>
            </div>
          </motion.a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
                className="relative text-[13px] font-semibold text-[#655667] hover:text-[#4A0E4E] transition-colors duration-300 group py-2"
              >
                {item.label}

                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#7A3A7D] rounded-full group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-5">

            <a
              href={loginLink}
              className="text-[13px] font-bold text-[#4A0E4E] hover:text-[#7A3A7D] transition-colors"
            >
              Log in
            </a>

            <motion.a
              href={SignINLink}
              whileHover={{
                scale: 1.035,
                boxShadow: "0 10px 25px rgba(74,14,78,0.22)",
              }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2.5 bg-[#4A0E4E] text-white px-6 py-3 rounded-full text-[13px] font-bold shadow-[0_5px_15px_rgba(74,14,78,0.13)] transition-colors duration-300 hover:bg-[#7A3A7D]"
            >
              Get Started

              <motion.span
                className="inline-flex"
                whileHover={{ x: 3 }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.span>
            </motion.a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-[#4A0E4E] bg-[#4A0E4E]/[0.06] hover:bg-[#4A0E4E]/[0.1] transition-colors"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-transform"
            >
              {isOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pb-6 pt-3 border-t border-[#4A0E4E]/[0.07]">

                <div className="flex flex-col gap-1">
                  {navLinks.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={closeMenu}
                      className="px-4 py-3.5 rounded-xl text-sm font-semibold text-[#655667] hover:text-[#4A0E4E] hover:bg-[#4A0E4E]/[0.05] transition-all"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-[#4A0E4E]/[0.07]">
                  <a
                    href="#login"
                    onClick={closeMenu}
                    className="flex-1 text-center py-3 rounded-full border border-[#4A0E4E]/20 text-[#4A0E4E] font-bold text-sm"
                  >
                    Log in
                  </a>

                  <a
                    href="#get-started"
                    onClick={closeMenu}
                    className="flex-1 text-center py-3 rounded-full bg-[#4A0E4E] text-white font-bold text-sm shadow-lg shadow-[#4A0E4E]/15"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  )
}
