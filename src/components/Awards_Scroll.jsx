"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaArrowUp } from "react-icons/fa";
import Image from "next/image";

export default function Awards_Scroll() {
    const containerRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const titleRef = useRef(null);
    const buttonRef = useRef(null);
    const [dotPositions, setDotPositions] = useState([]);
    const [titleBottom, setTitleBottom] = useState(0);
    const [buttonTop, setButtonTop] = useState(0);
    const [scrollY, setScrollY] = useState(0);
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
            date: "2nd Aug 2025",
            img: "/assets/award.jpg",
            title: "Best Innovation Award",
            desc: "Recognized for outstanding contributions in sports media innovation.",
            side: "right",
        },
        {
            date: "5th Jan 2026",
            img: "/assets/award.jpg",
            title: "Excellence in Media Award",
            desc: "Awarded for redefining fan experiences through creative storytelling.",
            side: "left",
            isLast: true,
        },
    ];

    // Calculate title bottom offset
    useEffect(() => {
        if (titleRef.current && containerRef.current) {
            const titleRect = titleRef.current.getBoundingClientRect();
            const containerRect = containerRef.current.getBoundingClientRect();
            setTitleBottom(titleRect.bottom - containerRect.top + 30);
        }
    }, []);

    // Calculate dot positions relative to date elements
    useEffect(() => {
        if (!scrollContainerRef.current || titleBottom === 0) return;

        const timeout = setTimeout(() => {
            const positions = Array.from(
                scrollContainerRef.current.querySelectorAll(".award-slide")
            ).map((el) => {
                const dateElement = el.querySelector(".award-date");
                if (dateElement) {
                    return el.offsetTop + dateElement.offsetTop + dateElement.offsetHeight / 2;
                }
                return el.offsetTop + el.offsetHeight / 2;
            });
            setDotPositions(positions);
        }, 100);

        return () => clearTimeout(timeout);
    }, [titleBottom]);

    // Calculate button top position
    useEffect(() => {
        if (buttonRef.current && scrollContainerRef.current) {
            const buttonContainer = buttonRef.current.closest(".flex");
            if (buttonContainer) {
                setButtonTop(buttonContainer.offsetTop);
            }
        }
    }, [dotPositions]);

    // Track scroll
    useEffect(() => {
        const handleScroll = () => {
            if (scrollContainerRef.current) {
                setScrollY(scrollContainerRef.current.scrollTop);
            }
        };
        const scroller = scrollContainerRef.current;
        if (scroller) {
            scroller.addEventListener("scroll", handleScroll);
            return () => scroller.removeEventListener("scroll", handleScroll);
        }
    }, []);

    const whiteLineHeight =
        buttonTop > 0 && titleBottom > 0
            ? buttonTop - titleBottom
            : dotPositions.length > 0
                ? (dotPositions[dotPositions.length - 1] || 0) - titleBottom + 50
                : 0;

    const maxYellowHeight =
        dotPositions.length > 0
            ? (dotPositions[dotPositions.length - 1] || 0) - titleBottom + 15
            : 0;

    const progressLineHeight =
        scrollContainerRef.current && maxYellowHeight > 0
            ? Math.min(
                ((scrollY /
                    ((scrollContainerRef.current.scrollHeight || 1) -
                        (scrollContainerRef.current.clientHeight || 1))) *
                    maxYellowHeight) ||
                0,
                maxYellowHeight
            )
            : 0;

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen max-sm:h-fit bg-[#111111] text-white overflow-hidden"
        >
            {/* Scrollable container */}
            <div
                ref={scrollContainerRef}
                className="hidden md:block h-full overflow-y-auto scroll-smooth overscroll-auto relative"
                style={{ scrollBehavior: "smooth" }}
            >
                {/* Spine */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 top-0 bottom-0 z-10">
                    <div
                        className="absolute left-0 right-0 bg-white"
                        style={{ top: titleBottom, height: whiteLineHeight }}
                    />
                    <motion.div
                        className="absolute left-0 right-0 bg-yellow-400 origin-top"
                        style={{ top: titleBottom }}
                        animate={{ height: progressLineHeight }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                {/* Intro */}
                <div className="flex flex-col items-center justify-center h-[50vh] text-center px-4">
                    <h2 ref={titleRef} className="text-4xl font-bold">
                        AWARDS
                    </h2>
                    <p className="text-gray-300 mt-2">THE JOURNEY OF EXCELLENCE</p>
                </div>

                {/* Award slides */}
                {awardsData.map((award, index) => (
                    <div
                        key={index}
                        className="relative flex items-center justify-center min-h-[50vh] px-8 award-slide"
                    >
                        {award.side === "left" ? (
                            <>
                                <div className="absolute left-[10%] bg-white text-black rounded-2xl shadow-lg overflow-hidden max-w-sm award-card">
                                    <Image
                                        src={award.img}
                                        alt={award.title}
                                        width={400}
                                        height={300}
                                        className="w-full h-76 object-cover"
                                    />
                                    <div className="p-4">
                                        <h3 className="font-bold text-xl">{award.title}</h3>
                                        <p className="text-gray-700 mt-2">{award.desc}</p>
                                    </div>
                                </div>
                                <div className="absolute left-[40%] text-yellow-400 font-bold text-lg award-date">
                                    {award.date}
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="absolute right-[40%] text-yellow-400 font-bold text-lg award-date">
                                    {award.date}
                                </div>
                                <div className="absolute right-[10%] bg-white text-black rounded-2xl shadow-lg overflow-hidden max-w-sm award-card">
                                    <Image
                                        src={award.img}
                                        alt={award.title}
                                        width={400}
                                        height={300}
                                        className="w-full h-76 object-cover"
                                    />
                                    <div className="p-4">
                                        <h3 className="font-bold text-xl">{award.title}</h3>
                                        <p className="text-gray-700 mt-2">{award.desc}</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                ))}

                {/* Button at the end */}
                <div className="flex justify-center pb-16">
                    <div ref={buttonRef} className="hidden md:block relative group">
                        <button
                            onClick={() => router.push("/content")}
                            className="group flex items-center gap-1.5 bg-black text-white px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400"
                        >
                            <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-14">
                                <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                            </span>
                            <span className="relative transition-all duration-500 group-hover:-translate-x-8 group-hover:text-black">
                                GALLERY
                            </span>
                        </button>
                    </div>
                </div>

                {/* Dots */}
                {dotPositions.map((position, index) => (
                    <motion.div
                        key={`dot-${index}`}
                        initial={{ scale: 0 }}
                        animate={{
                            scale: titleBottom + progressLineHeight >= position ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="absolute w-6 h-6 rounded-full bg-yellow-400 z-20"
                        style={{ top: `${position}px`, left: "calc(50% - 12px)", transform: "translateY(-50%)" }}
                    />
                ))}
            </div>

            {/* Mobile */}
            <div className="block md:hidden h-screen overflow-y-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold">AWARDS</h2>
                    <p className="text-gray-300 mt-2">THE JOURNEY OF EXCELLENCE</p>
                </div>
                {awardsData.map((award, index) => (
                    <div
                        key={index}
                        className="mb-6 bg-black text-white rounded-2xl shadow-lg overflow-hidden max-w-sm mx-auto"
                    >
                        <Image
                            src={award.img}
                            alt={award.title}
                            width={400}
                            height={300}
                            className="w-full h-76 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-bold text-xl">{award.title}</h3>
                            <p className="mt-2">{award.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
