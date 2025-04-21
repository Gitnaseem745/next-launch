"use client";

import { PlayCircle } from "lucide-react";
import { motion, AnimatePresence, } from "framer-motion";
import { useState, useRef } from "react";
import { siteConfig } from "@/config/siteConfig";
import { videoVariant } from "@/animations";

export function VideoContainer() {
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => {
        setIsPlaying(true);
        videoRef.current?.play();
    };

    const handleMouseLeave = () => {
        setIsPlaying(false);
        videoRef.current?.pause();
    };

    return (
        <motion.section
            variants={videoVariant}
            initial="hidden"
            whileInView="inView"
            viewport={{ once: true, amount: 0.2 }}
            className="container mx-auto px-4 mt-24">
            <div className="flex justify-center">
                <div className="w-full max-w-full h-[700px] max-xl:h-auto max-sm:max-w-full relative">
                    <motion.video
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        onDoubleClick={handleMouseEnter}
                        onClick={handleMouseLeave}
                        ref={videoRef}
                        src={siteConfig.home.sections.hero.heroVideoUrl}
                        className="rounded-xl shadow-2xl transition-transform duration-300 hover:scale-105 w-full mx-auto h-full object-cover"
                        loop
                        muted
                        playsInline
                    />
                    <AnimatePresence>
                        {!isPlaying && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                            >
                                <PlayCircle className="size-20 max-sm:size-10 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.section>
    );
}
