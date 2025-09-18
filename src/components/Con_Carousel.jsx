"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Con_Carousel({ items, slidesToShow = 4 }) {
    const [currentIndex, setCurrentIndex] = useState(items.length); // start in middle copy
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [visibleSlides, setVisibleSlides] = useState(slidesToShow);
    const trackRef = useRef(null);

    const totalSlides = items.length;
    const slideWidth = 280 + 16; // 280px + spacing
    const extendedItems = [...items, ...items, ...items];

    // Responsive handling
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setVisibleSlides(1);
            } else {
                setVisibleSlides(slidesToShow);
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [slidesToShow]);

    const prevSlide = () => {
        setCurrentIndex((prev) => prev - visibleSlides);
        setIsTransitioning(true);
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => prev + visibleSlides);
        setIsTransitioning(true);
    };

    const goToPage = (pageIndex) => {
        setCurrentIndex(pageIndex * visibleSlides + totalSlides);
        setIsTransitioning(true);
    };

    // Handle infinite loop snapping
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const handleTransitionEnd = () => {
            if (currentIndex >= totalSlides * 2) {
                setIsTransitioning(false);
                setCurrentIndex((prev) => prev - totalSlides);
            } else if (currentIndex < totalSlides) {
                setIsTransitioning(false);
                setCurrentIndex((prev) => prev + totalSlides);
            }
        };

        track.addEventListener("transitionend", handleTransitionEnd);
        return () => track.removeEventListener("transitionend", handleTransitionEnd);
    }, [currentIndex, totalSlides]);

    // Re-enable transition after snapping
    useEffect(() => {
        if (!isTransitioning) {
            const id = setTimeout(() => setIsTransitioning(true), 20);
            return () => clearTimeout(id);
        }
    }, [isTransitioning]);

    // Normalize for dots
    const normalizedIndex = (currentIndex % totalSlides + totalSlides) % totalSlides;
    const currentPageIndex = Math.floor(normalizedIndex / visibleSlides);
    const totalPages = Math.ceil(totalSlides / visibleSlides);

    return (
        <div className="w-full py-8 px-4">
            <div className="flex flex-col items-center">
                <div className="overflow-hidden w-full max-w-[1300px]">
                    <div
                        ref={trackRef}
                        className={`flex ${isTransitioning ? "transition-transform duration-500" : ""}`}
                        style={{ transform: `translateX(-${currentIndex * slideWidth}px)` }}
                    >
                        {extendedItems.map((item, idx) => (
                            <div
                                key={idx}
                                className="flex-shrink-0 w-[280px] h-[380px] mx-2 group rounded-xl overflow-hidden transition-colors duration-300 bg-white hover:bg-black"
                            >
                                <div className="relative w-full h-[220px] overflow-hidden">
                                    <Image
                                        src={item.img}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-opacity duration-300 group-hover:opacity-70"
                                    />
                                </div>
                                <div className="flex flex-col items-start mt-3 px-2 transition-colors duration-300">
                                    <h3 className="text-lg font-bold text-[#1E1E1E] group-hover:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 group-hover:text-gray-200">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pagination + Arrows */}
                <div className="flex justify-center items-center gap-4 mt-6">
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-transparent text-3xl transition"
                    >
                        &#8592;
                    </button>

                    <div className="flex justify-center items-center gap-2">
                        {Array.from({ length: totalPages }).map((_, idx) => (
                            <div
                                key={idx}
                                onClick={() => goToPage(idx)}
                                className={`h-2 rounded-full cursor-pointer transition-all ${currentPageIndex === idx
                                    ? "w-2 bg-[#111111]"
                                    : "w-2 bg-[#6D6D6D] opacity-40"
                                    }`}
                            ></div>
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-transparent text-3xl transition"
                    >
                        &#8594;
                    </button>
                </div>
            </div>
        </div>
    );
}
