"use client";

import React from "react";
import Press from "@/components/Press";

// Use public folder paths for images
const img1 = "/assets/news1.jpg";
const img2 = "/assets/news2.jpg";
const img3 = "/assets/award.jpg";
const img4 = "/assets/news3.jpg";

function News() {
  return (
    <>
      <div
        className="w-full min-h-screen"
        style={{
          background: `
                        radial-gradient(30% 20% at 100% 20%, #FFC645 0%, transparent 100%),
                        radial-gradient(30% 20% at 0% 20%, #FFC645 0%, transparent 100%)
                    `,
        }}
      >
        {/* Hero Section */}
        <section className="relative w-full flex flex-col items-center justify-center overflow-hidden px-4 py-20">
          <h1 className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full md:text-left md:pl-130 max-sm:ml-40">
            NEW <span className="text-gray-500 md:text-8xl">&</span>
          </h1>

          <h1 className="mt-4 text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full text-center max-md:ml-20">
            UPDATES
          </h1>

          <p className="mt-6 max-w-xl sm:max-w-2xl text-base sm:text-lg md:text-xl z-10 font-manrope text-gray-700 text-center md:text-right md:pl-50 max-md:ml-25">
            From trophies to stories — my <br />
            journey as it unfolds.
          </p>
        </section>

        {/* Faces Section */}
        <section className="max-w-[1400px] mx-auto px-6 py-16">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Faces, Places & Crazy Spaces
            </h2>
            <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
              Famous collabs, behind-the-scenes chaos and <br />
              everyday vibes — pick your view.
            </p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-8 gap-6">
            <div className="col-span-2 h-64 overflow-hidden rounded-xl">
              <img src={img1} alt="A1" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-4 h-64 overflow-hidden rounded-xl">
              <img src={img2} alt="B1" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 h-64 overflow-hidden rounded-xl">
              <img src={img3} alt="A2" className="w-full h-full object-cover" />
            </div>

            <div className="col-span-4 h-64 overflow-hidden rounded-xl">
              <img src={img2} alt="B2" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 h-64 overflow-hidden rounded-xl">
              <img src={img4} alt="A3" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 h-64 overflow-hidden rounded-xl">
              <img src={img1} alt="A4" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Mobile Grid */}
          <div className="grid grid-cols-2 gap-4 md:hidden">
            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img1} alt="A1" className="w-full h-full object-cover" />
            </div>
            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img2} alt="B1" className="w-full h-full object-cover" />
            </div>

            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img4} alt="B2" className="w-full h-full object-cover" />
            </div>
            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img3} alt="A2" className="w-full h-full object-cover" />
            </div>

            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img3} alt="A3" className="w-full h-full object-cover" />
            </div>
            <div className="h-40 overflow-hidden rounded-lg">
              <img src={img1} alt="B3" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      </div>

      <Press />
    </>
  );
}

export default News;
