"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

export default function Madness({ items }) {
    return (
        <div className="bg-[#111111] pt-12 px-6">
            {/* Heading & Subheading */}
            <div className="max-w-6xl mx-auto text-center mb-8">
                <h2 className="text-3xl font-bold text-white">Madness Collection</h2>
                <p className="text-gray-400 mt-2">
                    Explore our curated selection of madness-inspired creations.
                </p>
            </div>

            {/* Swiper Carousel */}
            <Swiper
                slidesPerView={4}
                spaceBetween={30}
                loop={true}
                slidesPerGroup={1}
                pagination={{ clickable: true }}
                navigation={true}
                modules={[Pagination, Navigation]}
                className="mySwiper max-w-[1400px] mx-auto"
                style={{ paddingBottom: 0 }}
                breakpoints={{
                    0: { slidesPerView: 1, spaceBetween: 15, centeredSlides: true },
                    640: { slidesPerView: 2, spaceBetween: 20, centeredSlides: true },
                    1024: { slidesPerView: 3, spaceBetween: 25, centeredSlides: true },
                    1280: { slidesPerView: 4, spaceBetween: 30, centeredSlides: true },
                }}
            >
                {items.concat(items).map((item, idx) => (
                    <SwiperSlide key={idx}>
                        <div className="madness-card relative w-full h-[400px] rounded-xl overflow-hidden shadow-md transition-all duration-300 mt-12 sm:mt-6 md:mt-8 lg:mt-12 group">
                            {/* Background Image */}
                            <img
                                src={item.img} // must be a public folder path like "/assets/xyz.png"
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            {/* Text Overlay */}
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                                <h3 className="text-lg font-bold text-white transform transition-all duration-300 group-hover:translate-y-[-10px]">
                                    {item.title}
                                </h3>
                                <p className="text-gray-300 text-sm mt-2 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom CSS for active slide height and arrows/pagination */}
            <style jsx global>{`
                .mySwiper .swiper-slide-active .madness-card {
                    height: 500px !important;
                    margin-top: 0 !important;
                }

                .mySwiper .swiper-pagination {
                    position: relative;
                    margin-top: 40px;
                }

                .swiper-button-next,
                .swiper-button-prev {
                    width: 40px;
                    height: 40px;
                    border-radius: 9999px;
                    background-color: transparent;
                    color: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s;
                    top: auto !important;
    bottom: 1px !important;
                }

                .swiper-button-next {
                    right: 40% !important;
                }

                .swiper-button-prev {
                    left: 40% !important;
                }

                .swiper-button-next:hover,
                .swiper-button-prev:hover {
                    background-color: #ffffff10;
                }

                .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background-color: #6d6d6d;
                    opacity: 0.4;
                    transition: all 0.3s;
                    margin: 0 4px !important;
                }

                .swiper-pagination-bullet-active {
                    width: 12px;
                    height: 12px;
                    background-color: #ffffff;
                    opacity: 1;
                }

                @media (max-width: 768px) {
                    .swiper-button-next {
                        right: 15% !important;
                    }
                    .swiper-button-prev {
                        left: 15% !important;
                    }
                }

                @media (max-width: 640px) {
                    .swiper-button-next,
                    .swiper-button-prev {
                        width: 35px;
                        height: 35px;
                    }
                }
            `}</style>
        </div>
    );
}
