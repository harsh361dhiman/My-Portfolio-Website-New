import React from 'react'
import { assets, profileData } from '../assets/asstes'
import { FaDownload } from 'react-icons/fa6'

function About() {
  return (
    <div id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text, Cards & Button */}
          <div className="order-1">
            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-700 mb-6">
              <span className="text-teal-600">About</span> Me
            </h2>

            <p className="text-md mb-4 leading-8 text-slate-600">
              React.js Developer with strong proficiency in JavaScript, HTML5, CSS3, and REST API integration. Experienced
              building responsive, component-driven web applications with interactive user interfaces. Currently pursuing MCA.
              Familiar with Agile workflows and skilled at debugging, API testing, and delivering high-quality frontend solutions.
            </p>

            <p className="mb-8 text-slate-700">
              <span className="text-zinc-800 text-lg font-bold">React &amp; Frontend:</span> React.js • React Hooks • Context API • JavaScript (ES6+) • HTML5 • CSS3
            </p>

            {/* Profile Cards - Same Height & Width */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {profileData.map((data, index) => {
                const IconComponent = data.icon
                return (
                  <div
                    key={index}
                    className="w-full h-full flex flex-col justify-between p-6 border border-zinc-400 rounded-xl hover:border-zinc-600 cursor-pointer hover:border-b-4 hover:border-r-4 hover:border-b-zinc-800 hover:border-r-zinc-800 transition duration-300 hover:-translate-y-1 bg-white"
                  >
                    <div>
                      <IconComponent className="text-3xl text-teal-600 mb-3" />
                      <h3 className="text-xl font-bold text-slate-800 mb-2">
                        {data.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {data.technologies.join(', ')}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Download Resume Button */}
            <div>
              <a
                href="/myresume.pdf"
                download="Harsh_Resume.pdf"
                className="inline-flex items-center gap-3 bg-slate-600 hover:bg-teal-700 text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Download Resume</span>
                <FaDownload />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image */}
          <div className="order-2 flex justify-center md:justify-end">
            <div className="w-full max-w-md h-[420px] rounded-2xl overflow-hidden border border-zinc-300 shadow-lg hover:shadow-xl transition duration-300">
              <img
                src={assets.profileImg}
                alt="Harsh Profile"
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default About
