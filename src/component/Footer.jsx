import React from 'react'
import { navMenu } from '../assets/asstes'
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Row: Logo, Navigation Links & Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-200">
          
          {/* Brand Logo (Navbar se matching) */}
          <div className="text-2xl font-bold text-zinc-800">
            <span>THE-</span>
            <span className="text-teal-800 font-orbitron">HARSH</span>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-slate-600 font-medium">
            {navMenu.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                className="hover:text-teal-600 transition duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/harsh361dhiman"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 border border-gray-300 rounded-full text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition duration-300"
            >
              <FaGithub className="text-lg" />
            </a>
            <a
              href="https://www.linkedin.com/in/harsh-dhiman01/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 border border-gray-300 rounded-full text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition duration-300"
            >
              <FaLinkedin className="text-lg" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 border border-gray-300 rounded-full text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition duration-300"
            >
              <FaInstagram className="text-lg" />
            </a>
            <a
              href="mailto:harsh361dhiman@gmail.com"
              aria-label="Email"
              className="p-2.5 border border-gray-300 rounded-full text-slate-700 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition duration-300"
            >
              <FaEnvelope className="text-lg" />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} THE-HARSH. All rights reserved.</p>
          <p>Designed &amp; Built with React &amp; Tailwind CSS</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
