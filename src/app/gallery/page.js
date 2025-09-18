"use client";

import React from "react";
import Gallery_Marquee from "@/components/Gallery_Marquee";
import Madness from "@/components/Madness";

// Use public folder for images to avoid import errors
const images = [
  "/assets/home_cont_4.jpg",
  "/assets/gallery1.png",
  "/assets/gallery2.png",
  "/assets/gallery3.png",
  "/assets/gallery4.png",
  "/assets/gallery5.png",
  "/assets/gallery6.png",
  "/assets/gallery7.png",
];

const madnessItems = [
  { img: "/assets/home_cont_4.jpg", title: "Madness 1", description: "Description 1" },
  { img: "/assets/gallery1.png", title: "Madness 2", description: "Description 2" },
  { img: "/assets/gallery2.png", title: "Madness 3", description: "Description 3" },
  { img: "/assets/gallery3.png", title: "Madness 4", description: "Description 4" },
  { img: "/assets/gallery4.png", title: "Madness 5", description: "Description 5" },
];

function Gallery() {
  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center overflow-hidden px-4 py-20">
        <h1 className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full md:text-left md:pl-85">
          GALLERY OF
        </h1>

        <h1 className="mt-4 text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-none z-10 w-full text-center max-md:ml-20">
          MY CHAOS
        </h1>

        <p className="mt-6 max-w-xl sm:max-w-2xl text-base sm:text-lg md:text-xl z-10 font-manrope text-black text-center md:text-right md:pl-80 max-md:ml-20">
          A PEEK INTO THE MOMENTS, MOOD, <br />
          AND MADNESS I'VE CAPTURED.
        </p>
      </section>

      {/* Marquee */}
      <Gallery_Marquee images={images} imageWidth={250} gap={30} />
      <div className="mb-2"></div>

      {/* Madness Carousel */}
      <Madness items={madnessItems} />
    </div>
  );
}

export default Gallery;
