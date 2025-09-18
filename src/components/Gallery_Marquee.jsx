import React from "react";

function Gallery_Marquee({ images, imageWidth = 200, imageHeight = 350, gap = 20 }) {
    return (
        <div className="overflow-hidden w-full relative" style={{ height: `${imageHeight + imageHeight / 2}px` }}>
            <div
                className="flex animate-marquee"
                style={{ gap: `${gap}px` }}
            >
                {/* Duplicate images for seamless loop */}
                {[...images, ...images].map((img, idx) => (
                    <div
                        key={idx}
                        className="flex-shrink-0 relative"
                        style={{
                            width: `${imageWidth}px`,
                            height: `${imageHeight}px`,
                            marginTop: idx % 2 === 1 ? `${imageHeight / 2}px` : "0px", // stagger effect
                        }}
                    >
                        <img
                            src={img}
                            alt={`Gallery ${idx}`}
                            className="w-full h-full object-cover rounded-xl"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery_Marquee;
