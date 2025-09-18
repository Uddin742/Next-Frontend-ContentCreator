"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaArrowUp, FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
    const router = useRouter();
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
            <div className="flex items-center justify-between max-w-7xl mx-auto px-6 py-3">
                {/* Left: Logo */}
                <div
                    className="flex items-center cursor-pointer"
                    onClick={() => router.push("/")}
                >
                    <Image
                        src="/assets/logo.png"
                        alt="Logo"
                        width={48}
                        height={48}
                        className="h-12 w-auto"
                        priority
                    />
                </div>

                {/* Desktop Navbar */}
                <nav className="hidden md:block bg-[#111111] rounded-md px-0.5 py-2">
                    <ul className="flex space-x-1">
                        {["Home", "Content", "Gallery", "News", "Contact"].map((item) => {
                            const href = item === "Home" ? "/" : `/${item.toLowerCase()}`;
                            const isActive = pathname === href;

                            return (
                                <li key={item}>
                                    <Link
                                        href={href}
                                        className={`px-4 py-2 rounded-md transition-colors duration-500 ${isActive
                                                ? "bg-white text-black"
                                                : "text-white hover:bg-gray-800"
                                            }`}
                                    >
                                        {item}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Desktop Book a Call Button */}
                <div className="hidden md:block relative group">
                    <button
                        onClick={() => router.push("/contact")}
                        className="group flex items-center gap-1.5 bg-black text-white px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400"
                    >
                        {/* Circle with Arrow */}
                        <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-19">
                            <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                        </span>
                        {/* Text */}
                        <span className="relative transition-all duration-500 group-hover:-translate-x-8 group-hover:text-black">
                            BOOK A CALL
                        </span>
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-2xl text-black"
                    onClick={() => setMobileMenuOpen(true)}
                >
                    <FaBars />
                </button>
            </div>

            {/* Mobile Fullscreen Menu (slides from right to left) */}
            <div
                className={`fixed top-0 right-0 w-full h-full bg-[#111111] text-white transform transition-transform duration-500 ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Top Row: Logo + Close */}
                <div className="flex items-center justify-between p-6">
                    <div
                        className="cursor-pointer"
                        onClick={() => {
                            router.push("/");
                            setMobileMenuOpen(false);
                        }}
                    >
                        <Image
                            src="/assets/logo.png"
                            alt="Logo"
                            width={48}
                            height={48}
                            className="h-12 w-auto"
                            priority
                        />
                    </div>
                    <button
                        className="text-3xl"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Centered Nav List */}
                <div className="flex flex-col items-center justify-center h-[80%] space-y-6 text-2xl">
                    {["Home", "Content", "Gallery", "News", "Contact"].map((item) => {
                        const href = item === "Home" ? "/" : `/${item.toLowerCase()}`;
                        const isActive = pathname === href;

                        return (
                            <Link
                                key={item}
                                href={href}
                                className={`px-6 py-2 rounded-md transition-colors duration-300 ${isActive
                                        ? "bg-white text-black"
                                        : "text-white hover:bg-gray-800"
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </header>
    );
}
