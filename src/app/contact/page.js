"use client";

import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";
import Image from "next/image";

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full flex flex-col items-center justify-center overflow-hidden px-4 py-20"
        style={{
          background: `radial-gradient(50% 40% at 50% 100%, #FFC645 0%, transparent 100%)`,
        }}
      >
        <h1 className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full text-center">
          GET IN TOUCH
        </h1>

        <p className="mt-6 max-w-xl sm:max-w-2xl text-base sm:text-lg md:text-xl z-10 font-manrope text-gray-700 text-center">
          Collaboration, conversation, or connection <br /> whatever it is, my inbox is open.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Contact Info Box */}
        <div className="relative bg-gradient-to-b from-[#424242] to-[#000000] text-white p-10 rounded-2xl overflow-hidden">
          {/* Background PNG from public folder */}
          <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none">
            <Image
              src="/assets/contact-bg.png"
              alt="Background Pattern"
              fill
              className="object-cover opacity-90"
            />
          </div>

          <div className="relative z-10">
            <h2 className="text-2xl font-bold">Contact Information</h2>
            <p className="mt-2 text-gray-300">
              Here’s how to reach me — no carrier pigeons required.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-center">
                <FaPhone className="text-white text-xl mr-2" />
                <span className="text-lg">+88017xxxxxxxxxxxxxx</span>
              </div>

              <div className="flex items-center">
                <FaEnvelope className="text-white text-xl mr-2" />
                <span className="text-lg">xyz@gmail.com</span>
              </div>

              <div className="flex items-center">
                <FaMapMarkerAlt className="text-white text-xl mr-2" />
                <span className="text-lg text-right">Lorem ipsum, askajs apsasa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="border-b border-black focus:outline-none py-2"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border-b border-black focus:outline-none py-2"
              />
            </div>

            <input
              type="text"
              placeholder="Your Subject"
              className="w-full border-b border-black focus:outline-none py-2"
            />

            <textarea
              rows={5}
              placeholder="Your Description"
              className="w-full border-b border-black focus:outline-none py-2 resize-none"
            ></textarea>

            <div className="hidden md:block relative group">
              <button className="group flex items-center gap-3 bg-black text-white px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400">
                <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-23">
                  <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                </span>
                <span className="relative transition-all duration-500 group-hover:-translate-x-10 group-hover:text-black">
                  SEND MESSAGE
                </span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
