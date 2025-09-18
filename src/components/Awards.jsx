"use client";

import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import Image from "next/image";

import "swiper/css";

export default function Awards() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const [dotPositions, setDotPositions] = useState([]);
    const [titleBottom, setTitleBottom] = useState(100);
    const router = useRouter();

    const awardsData = [
        {
            date: "2nd Aug 2025",
            img: "/assets/award.jpg",
            title: "Best Innovation Award",
            desc: "Recognized for outstanding contributions in sports media innovation.",
            side: "right",
        },
        {
            date: "12th Dec 2025",
            img: "/assets/award.jpg",
            title: "Community Impact Award",
            desc: "Honored for building engaging fan-driven platforms and experiences.",
            side: "left",
        },
        {
            date: "5th Jan 2026",
            img: "/assets/award.jpg",
            title: "Excellence in Media Award",
            desc: "Awarded for redefining fan experiences through creative storytelling.",
            side: "right",
            isLast: true,
        },
    ];

    // Calculate dot positions
    useEffect(() => {
        if (!containerRef.current) return;
        const positions = Array.from(
            containerRef.current.querySelectorAll(".award-slide")
        ).map((el) => el.offsetTop + el.offsetHeight / 2);
        setDotPositions(positions);
    }, []);

    // Calculate title bottom offset
    useEffect(() => {
        if (titleRef.current && containerRef.current) {
            const titleRect = titleRef.current.getBoundingClientRect();
            const containerRect = containerRef.current.getBoundingClientRect();
            setTitleBottom(titleRect.bottom - containerRect.top + 20);
        }
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowDown" && activeIndex === awardsData.length) {
                e.preventDefault();
                router.push("/content");
            }
        };
        window.addEventListener("keydown", handleKeyDown, { capture: true });
        return () =>
            window.removeEventListener("keydown", handleKeyDown, { capture: true });
    }, [activeIndex, router, awardsData.length]);

    const spineTop = activeIndex === 0 ? titleBottom : 0;

    return (
        <section
            className="relative w-full h-screen max-sm:h-fit bg-[#111111] text-white overflow-hidden"
            ref={containerRef}
        >
            {/* Spine */}
            <div
                className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 z-10"
                style={{
                    top: spineTop,
                    bottom: activeIndex === awardsData.length ? "80px" : 0,
                }}
            >
                <div className="absolute left-0 right-0 top-0 bottom-0 bg-white" />
                <motion.div
                    className="absolute left-0 right-0 bg-yellow-400 origin-top"
                    initial={{ height: 0 }}
                    animate={{
                        height: activeIndex === 0 ? 0 : dotPositions[activeIndex - 1] - spineTop || 0,
                    }}
                    transition={{ duration: 0.6 }}
                />
            </div>

            {/* Desktop Swiper */}
            <div className="hidden md:block h-full">
                <Swiper
                    direction="vertical"
                    slidesPerView={1}
                    keyboard={{ enabled: true, onlyInViewport: true }}
                    modules={[Keyboard]}
                    onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                    className="h-full"
                >
                    {/* Intro Slide */}
                    <SwiperSlide>
                        <div className="flex flex-col items-center justify-center h-full text-center px-4">
                            <h2 ref={titleRef} className="text-4xl font-bold">
                                AWARDS
                            </h2>
                            <p className="text-gray-300 mt-2">THE JOURNEY OF EXCELLENCE</p>
                            <p className="text-xl text-gray-400 mt-2 mb-60">
                                Press ↓ key to begin the journey
                            </p>
                        </div>
                    </SwiperSlide>

                    {/* Award Slides */}
                    {awardsData.map((award, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative flex items-center justify-center h-full px-8 award-slide">
                                {/* Dot */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: activeIndex === index + 1 ? 1 : 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-yellow-400 z-20"
                                />

                                {/* Card + Date */}
                                {award.side === "left" ? (
                                    <>
                                        <motion.div
                                            initial={{ x: -200, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ duration: 0.8 }}
                                            className="absolute right-1/3 mr-[320px] bg-white text-black rounded-2xl shadow-lg overflow-hidden max-w-sm"
                                        >
                                            <Image
                                                src={award.img}
                                                alt={award.title}
                                                width={400}
                                                height={224}
                                                className="w-full h-56 object-cover"
                                            />
                                            <div className="p-4">
                                                <h3 className="font-bold text-xl">{award.title}</h3>
                                                <p className="text-gray-700 mt-2">{award.desc}</p>
                                            </div>
                                        </motion.div>

                                        <motion.div
                                            initial={{ x: 200, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ duration: 0.8 }}
                                            className="absolute left-1/2 ml-[120px] text-yellow-400 font-bold text-lg"
                                        >
                                            {award.date}
                                        </motion.div>
                                    </>
                                ) : (
                                    <>
                                        <motion.div
                                            initial={{ x: -200, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ duration: 0.8 }}
                                            className="absolute right-1/2 mr-[120px] text-yellow-400 font-bold text-lg"
                                        >
                                            {award.date}
                                        </motion.div>

                                        <motion.div
                                            initial={{ x: 200, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ duration: 0.8 }}
                                            className="absolute left-1/3 ml-[320px] bg-white text-black rounded-2xl shadow-lg overflow-hidden max-w-sm"
                                        >
                                            <Image
                                                src={award.img}
                                                alt={award.title}
                                                width={400}
                                                height={224}
                                                className="w-full h-56 object-cover"
                                            />
                                            <div className="p-4">
                                                <h3 className="font-bold text-xl">{award.title}</h3>
                                                <p className="text-gray-700 mt-2">{award.desc}</p>
                                            </div>
                                        </motion.div>
                                    </>
                                )}

                                {award.isLast && (
                                    <motion.button
                                        onClick={() => router.push("/content")}
                                        initial={{ y: 100, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ duration: 0.8 }}
                                        className="absolute bottom-10 flex items-center gap-3 bg-white text-black px-2 py-1.5 rounded-full overflow-hidden group hover:bg-yellow-400"
                                    >
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black transform transition-all duration-500 group-hover:translate-x-17">
                                            <ArrowUp className="w-4 h-4 text-white transform transition-transform duration-500 group-hover:rotate-90" />
                                        </div>
                                        <span className="font-bold text-lg transition-all duration-500 group-hover:-translate-x-9">
                                            GALLERY
                                        </span>
                                    </motion.button>
                                )}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Mobile view */}
            <div className="block md:hidden px-4 py-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold">AWARDS</h2>
                    <p className="text-gray-300 mt-2">THE JOURNEY OF EXCELLENCE</p>
                </div>
                {awardsData.map((award, index) => (
                    <div
                        key={index}
                        className="mb-6 border border-white rounded-xl bg-black text-white overflow-hidden"
                    >
                        <Image
                            src={award.img}
                            alt={award.title}
                            width={400}
                            height={224}
                            className="w-full h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-bold text-xl">{award.title}</h3>
                            <p className="text-gray-200 mt-2">{award.desc}</p>
                            <p className="mt-2 text-yellow-400 font-bold">{award.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
