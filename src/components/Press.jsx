"use client";

import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FaArrowUp } from "react-icons/fa";

const newsData = [
    {
        source: "The Business Standard",
        date: "30 June, 2022",
        title: "Shihab Hasan Neyon: Inside the life of a content creator",
        img: "/assets/pressimgs/pressimg1.png",
    },
    {
        source: "Tech Insider",
        date: "12 July, 2022",
        title: "The rise of IoT in everyday life",
        img: "/assets/pressimgs/pressimg2.png",
    },
    {
        source: "Daily Chronicle",
        date: "5 Aug, 2022",
        title: "Top 10 startups to watch in 2025",
        img: "/assets/pressimgs/pressimg3.png",
    },
    {
        source: "Global News",
        date: "20 Aug, 2022",
        title: "Sustainable energy solutions for modern cities",
        img: "/assets/pressimgs/pressimg4.png",
    },
    {
        source: "Media Today",
        date: "1 Sep, 2022",
        title: "How content creation is evolving",
        img: "/assets/pressimgs/pressimg5.png",
    },
    {
        source: "Finance Weekly",
        date: "15 Sep, 2022",
        title: "Investment trends for tech enthusiasts",
        img: "/assets/pressimgs/pressimg6.png",
    },
];

export default function Press() {
    const pathname = usePathname();
    const router = useRouter();
    const isNewsPage = pathname === "/news";

    // Color config based on page
    const bgColor = isNewsPage ? "bg-[#111111]" : "bg-white";
    const headingColor = isNewsPage ? "text-white" : "text-[#111111]";
    const subHeadingColor = isNewsPage ? "text-white" : "text-[#4D4D4D]";
    const textColor = isNewsPage ? "text-white" : "text-[#111111]";
    const secondaryTextColor = isNewsPage ? "text-white" : "text-[#4D4D4D]";
    const hoverBg = isNewsPage ? "hover:bg-white" : "hover:bg-[#111111]";
    const hoverText = isNewsPage ? "group-hover:text-[#111111]" : "group-hover:text-white";

    return (
        <section className={`w-full py-16 px-4 ${bgColor}`}>
            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className={`text-4xl font-bold ${headingColor}`}>Hot Off the Press</h2>
                <p className={`mt-2 text-lg ${subHeadingColor}`}>
                    Breaking stories, fresh updates, and moments you don’t wanna miss.
                </p>
            </div>

            {/* Grid */}
            <div className="max-w-[1400px] mx-auto press-grid grid gap-6 md:grid-cols-3 md:grid-rows-2 mb-8">
                {newsData.map((news, index) => (
                    <div
                        key={index}
                        className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${hoverBg}`}
                    >
                        {/* Image */}
                        <div className="relative w-full h-64">
                            <Image
                                src={news.img}
                                alt={news.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Text Section */}
                        <div className="p-4 flex flex-col gap-2">
                            <div className={`flex justify-between ${secondaryTextColor} ${hoverText}`}>
                                <span>{news.source}</span>
                                <span>{news.date}</span>
                            </div>
                            <p className={`font-semibold text-lg ${textColor} ${hoverText}`}>{news.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Home-only button */}
            {!isNewsPage && (
                <div className="flex justify-center mt-8">
                    <button
                        onClick={() => router.push("/news")}
                        className="group flex items-center gap-3 bg-black text-white px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400"
                    >
                        {/* Circle with Arrow */}
                        <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-22">
                            <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                        </span>
                        {/* Text */}
                        <span className="relative transition-all duration-500 group-hover:-translate-x-10 group-hover:text-black">
                            VIEW ALL NEWS
                        </span>
                    </button>
                </div>
            )}
        </section>
    );
}
