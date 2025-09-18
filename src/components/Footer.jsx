"use client";

import { FaArrowUp, FaRegCopyright, FaHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    const router = useRouter();

    return (
        <footer className="bg-[#111111] text-white px-6 py-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Left Section */}
                <div className="max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
                    <Image
                        src="/assets/logo.png"
                        alt="Logo"
                        width={48}
                        height={48}
                        className="h-12 w-auto mb-4"
                        priority
                    />
                    <p className="text-gray-300 mb-6 max-w-sm">
                        Wanna a brand collab in mind, or just want to talk football?
                        I’d love to hear from you.
                    </p>
                    {/* Book a Call Button */}
                    <button
                        onClick={() => router.push("/contact")}
                        className="group flex items-center gap-3 bg-white text-black px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400"
                    >
                        {/* Circle with Arrow */}
                        <span className="flex items-center justify-center w-8 h-8 bg-black text-white rounded-full transform transition-all duration-500 group-hover:translate-x-20">
                            <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                        </span>
                        {/* Text */}
                        <span className="relative transition-all duration-500 group-hover:-translate-x-8 group-hover:text-black">
                            BOOK A CALL
                        </span>
                    </button>
                </div>

                {/* Right Section */}
                <div className="grid grid-cols-2 gap-10">
                    {/* Quicklinks */}
                    <div>
                        <h3 className="font-semibold mb-4">Quicklinks</h3>
                        <ul className="space-y-2">
                            {["Home", "Content", "Gallery", "News", "Contact"].map((item) => {
                                const href = item === "Home" ? "/" : `/${item.toLowerCase()}`;
                                return (
                                    <li key={item}>
                                        <Link
                                            href={href}
                                            className="text-gray-300 hover:text-white transition"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Follow Ne On */}
                    <div>
                        <h3 className="font-semibold mb-4">FOLLOW NE ON</h3>
                        <ul className="space-y-2">
                            {["Facebook", "Instagram", "Youtube", "TikTok"].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-gray-300 hover:text-white transition"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 my-8"></div>

            {/* Bottom Row */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4">
                <p className="flex items-center gap-1">
                    <FaRegCopyright /> All rights reserved
                </p>
                <p className="flex items-center gap-1">
                    Made with <FaHeart className="text-red-500" /> by ANTOPOLIS
                </p>
            </div>

            {/* Scrolling marquee */}
            <div className="overflow-hidden h-[340px] mt-6">
                <div className="flex whitespace-nowrap animate-marquee mt-5">
                    {[...Array(6)].map((_, i) => (
                        <span
                            key={i}
                            className="text-[200px] font-bold text-white mx-20"
                            style={{ transform: "scaleY(2)" }}
                        >
                            Neyon & On
                        </span>
                    ))}
                    {[...Array(6)].map((_, i) => (
                        <span
                            key={`dup-${i}`}
                            className="text-[200px] font-bold text-white mx-20"
                            style={{ transform: "scaleY(2)" }}
                        >
                            Neyon & On
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
}
