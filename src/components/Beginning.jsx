"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function Beginning() {
    const slidesData = [
        {
            img: "/assets/home_cont_1.jpg",
            title: "MATCH DAY EXPERIENCE VIDEOS",
            bgColor: "#EBFAF2",
            titleColor: "#006C36",
        },
        {
            img: "/assets/home_cont_2.jpg",
            title: "GAMIFICATION VIDEOS",
            bgColor: "#E5F0FF",
            titleColor: "#002B6C",
        },
        {
            img: "/assets/home_cont_3.png",
            title: "LOCAL SPORTING EVENTS",
            bgColor: "#FFEEE5",
            titleColor: "#6C2600",
        },
        {
            img: "/assets/home_cont_41.jpg",
            title: "INTERNATIONAL COVERAGE",
            bgColor: "#FDE7F3",
            titleColor: "#6C003B",
        },
    ];

    return (
        <section className="relative w-full">
            {/* Top background section */}
            <div className="absolute top-0 left-0 w-full h-[200px] bg-[#111111] -z-10" />

            <div className="relative max-w-7xl mx-auto px-6 pt-12">
                {/* Mobile Heading */}
                <h1 className="md:hidden text-4xl text-white font-bold text-center leading-tight z-10">
                    WHO I AM IS ONLY THE BEGINNING
                </h1>

                {/* Full width image */}
                <div className="relative w-full h-[650px] max-md:h-70 rounded-2xl shadow-lg overflow-hidden">
                    <Image
                        src="/assets/beginningimg.png"
                        alt="Beginning"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Text Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                    <h2 className="hidden md:block text-4xl md:text-5xl font-bold leading-tight text-black">
                        WHO I AM IS ONLY THE BEGINNING
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        I’m Shihab Hasan Neyon, the voice and vision behind Neyon & ON.
                        What began as a love for football has grown into one of
                        Bangladesh’s most engaging sports platforms. I thrive on breaking
                        stories, delivering sharp analysis, and capturing moments fans
                        remember.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                    {[
                        { count: "1.6 M", label: "Facebook Followers" },
                        { count: "420 k", label: "YouTube Subscribers" },
                        { count: "755 k", label: "TikTok Followers" },
                        { count: "138 k", label: "Instagram Followers" },
                    ].map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center bg-white shadow-md rounded-2xl p-6">
                            <h3 className="text-3xl md:text-4xl font-bold text-black">
                                {stat.count} <span className="text-yellow-400">+</span>
                            </h3>
                            <p className="text-gray-600 mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Content I make Section */}
                <div className="mt-20 text-center relative max-w-7xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-black mb-12">Content I make</h2>

                    {/* Desktop Slider */}
                    <div className="hidden md:block mb-2">
                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                nextEl: ".custom-next",
                                prevEl: ".custom-prev",
                            }}
                            speed={600}
                            effect="slide"
                            spaceBetween={30}
                            slidesPerView={1}
                            className="relative"
                        >
                            {slidesData.map((slide, idx) => (
                                <SwiperSlide key={idx}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 rounded-2xl p-10"
                                        style={{ backgroundColor: slide.bgColor }}
                                    >
                                        <div className="text-left relative">
                                            <h3 className="text-5xl font-bold" style={{ color: slide.titleColor }}>
                                                {slide.title}
                                            </h3>
                                            <p className="text-gray-700 mt-4 text-2xl font-bold">Place: Mirpur</p>
                                            <p className="text-gray-700 mt-4" style={{ fontFamily: "manrope" }}>
                                                Lorem ipsum dolor sit amet consectetur. Scelerisque parturient eget
                                                senectus urna. Neque pellentesque donec augue tincidunt ut integer
                                                sed nibh. Suspendisse iaculis faucibus accumsan ut nunc dapibus.
                                                Nunc ultrices amet tempor elementum mattis vestibulum risus fermentum aliquam.
                                            </p>
                                            <div className="absolute bottom-[-120px] right-0 flex space-x-3">
                                                <div className="custom-prev w-10 h-10 flex items-center justify-center rounded-full bg-white/70 text-gray-800 shadow hover:bg-white hover:scale-110 transition-all duration-200 cursor-pointer">
                                                    &#10094;
                                                </div>
                                                <div className="custom-next w-10 h-10 flex items-center justify-center rounded-full bg-white/70 text-gray-800 shadow hover:bg-white hover:scale-110 transition-all duration-200 cursor-pointer">
                                                    &#10095;
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative w-full h-[500px] rounded-xl overflow-hidden">
                                            <Image
                                                src={slide.img}
                                                alt={slide.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    {/* Mobile View */}
                    <div className="md:hidden space-y-10">
                        {slidesData.map((slide, idx) => (
                            <div key={idx} className="rounded-2xl p-6" style={{ backgroundColor: slide.bgColor }}>
                                <div className="relative w-full h-64 rounded-xl overflow-hidden mb-6">
                                    <Image src={slide.img} alt={slide.title} fill className="object-cover" />
                                </div>
                                <h3 className="text-3xl font-bold mb-2 text-center" style={{ color: slide.titleColor }}>
                                    {slide.title}
                                </h3>
                                <p className="text-xl font-semibold mb-4 text-center">Place: Mirpur</p>
                                <p className="text-gray-700 text-center">
                                    Lorem ipsum dolor sit amet consectetur. Scelerisque parturient eget
                                    senectus urna. Neque pellentesque donec augue tincidunt ut integer
                                    sed nibh. Suspendisse iaculis faucibus accumsan ut nunc dapibus.
                                    Nunc ultrices amet tempor elementum mattis vestibulum risus fermentum aliquam.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
