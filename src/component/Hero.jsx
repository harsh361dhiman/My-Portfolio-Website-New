import React from 'react'
import { FaArrowRight, FaArrowLeft, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { assets } from '../assets/asstes' // <-- Yeh line add karein


const Hero = () => {
  return (
    <div id="home" className="min-h-screen flex items-center pt-16">

        <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:txt-left">
        <h1 className="text-5xl sm:text-6xl md:text-7xl fount-bold md-10">
            <span className="text-zinc-700">FrontEnd Developer</span>
            <br/>
            <span className="text-cyan-700">React.js</span>
        </h1>
        <p className="text-xl text-zinc-900 mt-8">
            I craft immersive web experiences at the intersection of design and technology.
        </p>
        <div className="flex file-col md:flex-row items-center gap-4">
            <button className="flex gap-2 items-center px-10 py-4 bg-black rounded-full text-slate-200 hover:text-white cursor-pointer mt-6">
                View My Work
                <FaArrowRight/>
            </button>
            <button className="flex items-center gap-2 border border-slate-400 rounded-full px-10 py-4 hover:border-slate-800 transition duration-300 cursor-pointer mt-6">
                Contact Me
                <FaArrowRight/>
                </button>
        </div>
        </div>
        {/* Image */}
<div className="flex justify-center">
  <div className="relative w-72 h-72 sm:w-80 sm:h-80 floating">
    <div className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-600/30 glow">
      <img className="w-full h-full object-cover" src={assets.profileImg} alt="profile" />
    </div>
    {/* 1+ Years Exp Box (No Background Color) */}
<div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-xl border border-slate-400/40 bg-transparent overflow-hidden p-3">
  <div className="w-full h-full flex items-center justify-center">
    <div className="text-center">
      <div className="text-3xl font-bold text-slate-400 hover:text-sky-400">1+</div>
      <div className="text-sm font-medium text-slate-400 hover:text-sky-400">years Exp..</div>
    </div>
  </div>
</div>

  </div>
</div>

        </div>

        </div>

    </div>
  )
}

export default Hero