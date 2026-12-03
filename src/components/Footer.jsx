
"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const footerSections = [
    {
      title: "Explore",
      links: [
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#how-it-works" },
        { name: "Why Campus Ride", href: "#why-us" },
      ],
    },
    {
      title: "Get Started",
      links: [
        { name: "Launch Web App", href: "#download" },
        { name: "Get in Touch", href: "mailto:hello@campusride.com" },
      ],
    },
  ]

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com/" },
    { name: "X", href: "https://x.com/" },
    { name: "LinkedIn", href: "https://linkedin.com/" },
  ]

  return (
    <footer className="border-t border-[#4A0E4E]/10 bg-white px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <a href="#" className="mb-5 inline-flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/logo1.png"
                  alt="Campus Ride logo"
                  className="h-[85%] w-[85%] object-contain"
                />
              </div>

              <span className="text-xl font-bold tracking-tight text-[#4A0E4E]">
                Campus Ride
              </span>
            </a>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              Making campus transportation easier, more convenient, and
              accessible. Wherever campus takes you, Campus Ride gets you there.
            </p>

            <a
              href="#download"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4A0E4E] transition-all hover:gap-3"
            >
              Explore Campus Ride
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="mb-5 text-sm font-bold text-[#4A0E4E]">
                {section.title}
              </h4>

              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-[#7A3A7D]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 border-t border-[#4A0E4E]/10 pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="text-center text-sm text-gray-400 md:text-left">
            © {new Date().getFullYear()} Campus Ride. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 transition-colors hover:text-[#4A0E4E]"
              >
                {social.name}
              </a>
            ))}
          </div>
        </motion.div>

      </div>
    </footer>
  )
}
