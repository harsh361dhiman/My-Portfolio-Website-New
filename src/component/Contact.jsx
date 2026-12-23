import React, { useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa6'

const Contact = () => {
  const [result, setResult] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    setResult('Message sent successfully!')
    event.target.reset()
  }

  return (
    <div id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Center Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-700 mb-4">
            Get in <span className="text-teal-600">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to drop a message below!
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full p-3.5 outline-none border border-zinc-400 rounded-lg bg-white focus:border-teal-600 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full p-3.5 outline-none border border-zinc-400 rounded-lg bg-white focus:border-teal-600 transition"
            />
          </div>

          <textarea
            rows="5"
            name="message"
            placeholder="Enter your message"
            required
            className="w-full p-3.5 outline-none border border-zinc-400 rounded-lg bg-white focus:border-teal-600 transition mb-6"
          ></textarea>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="inline-flex items-center gap-3 bg-slate-600 hover:bg-teal-700 text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Send Message</span>
              <FaPaperPlane />
            </button>
          </div>

          {result && (
            <p className="text-center text-teal-600 font-medium mt-4">
              {result}
            </p>
          )}
        </form>

      </div>
    </div>
  )
}

export default Contact
