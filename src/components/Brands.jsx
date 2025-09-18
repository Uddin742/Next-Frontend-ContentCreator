"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// List of brand image paths in public folder
const brands = [
    "/assets/brandimgs/brand_1.png",
    "/assets/brandimgs/brand_2.png",
    "/assets/brandimgs/brand_3.png",
    "/assets/brandimgs/brand_4.png",
    "/assets/brandimgs/brand_5.png",
    "/assets/brandimgs/brand_6.png",
    "/assets/brandimgs/brand_7.png",
    "/assets/brandimgs/brand_8.png",
    "/assets/brandimgs/brand_9.png",
    "/assets/brandimgs/brand_10.png",
    "/assets/brandimgs/brand_11.png",
    "/assets/brandimgs/brand_12.png",
];

export default function Brands() {
    return (
        <section className="w-full py-12 bg-[#111111] overflow-hidden">
            <Swiper
                modules={[Autoplay]}
                slidesPerView={6} // desktop default
                spaceBetween={20}
                loop={true}
                loopedSlides={brands.length}
                speed={3000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                }}
                allowTouchMove={false}
                className="brands-swiper"
                breakpoints={{
                    320: { slidesPerView: 2, spaceBetween: 10 }, // small phones
                    480: { slidesPerView: 3, spaceBetween: 10 }, // bigger phones
                    768: { slidesPerView: 4, spaceBetween: 15 }, // tablets
                    1024: { slidesPerView: 6, spaceBetween: 20 }, // desktop (same as your current)
                }}
            >
                {brands.concat(brands).map((brand, index) => (
                    <SwiperSlide key={index} className="flex items-center justify-center">
                        <img
                            src={brand}
                            alt={`Brand ${index + 1}`}
                            className="h-16 object-contain"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

        </section>
    );
}
