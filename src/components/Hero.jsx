"use client"; // <-- add this at the top

import Image from "next/image";
import { FaArrowUp } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function Hero() {
    const router = useRouter();

    return (
        <section
            className="relative w-full flex flex-col items-center justify-start overflow-hidden"
            style={{
                background: `radial-gradient(30% 60% at 50% 0%, #FFC645 0%, #FFFFFF 100%)`,
            }}
        >
            {/* Heading */}
            <h1 className="hidden md:block text-[300px] w-full font-bold text-center z-10">
                NEYON & ON
            </h1>
            <h1 className="md:hidden mt-20 text-[175px] font-bold text-center leading-tight z-10">
                NEYON <br /> & ON
            </h1>

            {/* Desktop Layout */}
            <div className="hidden md:flex relative mt-[-150px] w-full items-center justify-center z-10">
                <Image
                    src="/assets/hero_img.png"
                    alt="Hero"
                    className="max-w-[60%] max-h-[50vh] object-contain"
                    width={800}
                    height={600}
                />

                {/* Left Text */}
                <div className="absolute left-[20%] top-[70%] transform -translate-y-1/2 flex flex-col items-start text-left">
                    <span className="text-[30px] font-semibold text-black">
                        The man behind the camera
                    </span>
                    <span className="text-[30px] text-gray-700">
                        content, and chaos!
                    </span>
                </div>

                {/* Right Button */}
                <div className="absolute right-[20%] top-[70%] transform -translate-y-1/2">
                    <div className="relative group">
                        <button
                            onClick={() => router.push("/contact")}
                            className="group flex items-center gap-3 bg-black text-white px-2 py-1.5 rounded-full transition-all duration-500 hover:bg-yellow-400"
                        >
                            <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-30">
                                <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                            </span>
                            <span className="relative transition-all duration-500 group-hover:-translate-x-8 group-hover:text-black">
                                EXPLORE MY WORLD
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className="flex md:hidden flex-col items-center justify-center z-10 mt-[-20px] px-4">
                <Image
                    src="/assets/hero_img.png"
                    alt="Hero"
                    className="max-w-[80%] object-contain -mt-45"
                    width={400}
                    height={300}
                />

                <div className="flex flex-col items-center text-center mt-4">
                    <span className="text-lg sm:text-xl font-semibold text-black">
                        The man behind the camera
                    </span>
                    <span className="text-lg sm:text-xl text-gray-700">
                        content, and chaos!
                    </span>
                </div>

                <div className="mt-6">
                    <div className="relative group">
                        <button
                            onClick={() => router.push("/contact")}
                            className="group flex items-center gap-3 bg-black text-white px-6 py-2 rounded-full transition-all duration-500 hover:bg-yellow-400"
                        >
                            <span className="flex items-center justify-center w-8 h-8 bg-white text-black rounded-full transform transition-all duration-500 group-hover:translate-x-20">
                                <FaArrowUp className="transition-transform duration-500 group-hover:rotate-90" />
                            </span>
                            <span className="relative transition-all duration-500 group-hover:-translate-x-8 group-hover:text-black">
                                EXPLORE MY WORLD
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
