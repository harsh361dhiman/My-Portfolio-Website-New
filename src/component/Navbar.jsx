import React from 'react'
import { navMenu } from '../assets/asstes'
import { FaArrowRight } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="fixed w-full py-4 z-50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo - Click karne par upar Home par jayega */}
          <a href="#home" className="text-2xl font-bold text-zinc-800 cursor-pointer">
            <span>THE-</span>
            <span className="text-teal-800 font-orbitron">HARSH</span>
          </a>

          {/* Menu - .toLowerCase() add kiya taaki #home, #work, #about match karein */}
          <div className="hidden md:flex space-x-8 border border-gray-200 rounded-full px-10 py-4 bg-white/70">
            {navMenu.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                className="text-zinc-700 hover:text-teal-700 font-medium transition duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Resume Button - Click karne par Resume download hoga */}
          <div>
            <a
              href="/myresume.pdf"
              download="Harsh_Resume.pdf"
              className="px-8 py-3.5 border border-zinc-800 rounded-full flex items-center gap-2 cursor-pointer text-slate-600 hover:text-slate-900 hover:bg-zinc-100 hover:-translate-y-0.5 transition duration-300"
            >
              Resume
              <FaArrowRight className="text-gray-500 text-sm" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
