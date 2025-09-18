"use client";

import React from "react";
import Con_Carousel from "@/components/Con_Carousel";
import Image from "next/image";

// Use public folder for images to avoid import errors
const carouselData1 = [
  {
    img: "/assets/contentimg1.png",
    title: "Lorem Ipsum is simply dummy text of the printing",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: "/assets/contentimg2.png",
    title: "Lorem Ipsum is simply dummy text of the printing",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: "/assets/contentimg3.png",
    title: "Lorem Ipsum is simply dummy text of the printing",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: "/assets/contentimg4.png",
    title: "Lorem Ipsum is simply dummy text of the printing",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

const carouselSections = [
  {
    heading: "Match Day Mayhem",
    text: "Feel the roar, smell the turf, and live every heartbeat of the game.",
  },
  {
    heading: "Challenge Zone",
    text: "Push your limits, test your skills, and conquer the ultimate challenges.",
  },
  {
    heading: "Creative Sparks",
    text: "Ignite your imagination and watch creativity come alive in every move.",
  },
  {
    heading: "Epic Adventures",
    text: "Dive into thrilling experiences and capture moments that last forever.",
  },
];

function Content() {
  return (
    <div
      className="w-full min-h-screen"
      style={{
        background: `
                    radial-gradient(50% 10% at 100% 0%, #FFC645 0%, transparent 100%),
                    radial-gradient(50% 10% at 0% 10%, #FFC645 0%, transparent 100%)
                `,
      }}
    >
      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center overflow-hidden px-4 py-20">
        <h1 className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full md:text-left md:pl-85">
          MY CREATIVE
        </h1>

        <h1 className="mt-4 text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full text-center max-md:ml-20">
          PLAYGROUND
        </h1>

        <p className="mt-6 max-w-xl sm:max-w-2xl text-base sm:text-lg md:text-xl z-10 font-manrope text-gray-700 text-center md:text-right md:pl-80 max-md:ml-25">
          From epic match days to wild challenges <br />
          this is where my creativity plays full-time.
        </p>
      </section>

      <div className="px-4 py-20 max-w-[1300px] mx-auto space-y-20">
        {carouselSections.map((section, idx) => (
          <div key={idx}>
            <div className="mb-6 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E1E1E]">
                {section.heading}
              </h2>
              <p className="mt-2 text-gray-600 text-lg md:text-xl">
                {section.text}
              </p>
            </div>

            {/* Carousel with Next.js Images */}
            <Con_Carousel
              items={carouselData1.map((item) => ({
                ...item,
                img: item.img, // Path remains to public folder
              }))}
              slidesToShow={4}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Content;
