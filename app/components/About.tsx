'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Parallax logic
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            // Calculate progress: 0 when top of section enters view, 1 when bottom leaves
            // Or simpler: relative to center of viewport

            if (rect.top < viewHeight && rect.bottom > 0) {
                // Element is in view
                const progress = 1 - (rect.bottom / (viewHeight + rect.height));

                // Move text faster than image for parallax
                if (textRef.current) {
                    animate(textRef.current, {
                        translateY: progress * -50, // Move up slightly
                        duration: 0,
                        easing: 'linear'
                    });
                }

                if (imageRef.current) {
                    animate(imageRef.current, {
                        translateY: progress * -150, // Move up faster
                        duration: 0,
                        easing: 'linear'
                    });
                }
            }
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && sectionRef.current) {
                    animate(sectionRef.current, {
                        opacity: [0, 1],
                        translateY: [50, 0],
                        easing: 'easeOutQuad',
                        duration: 1000,
                        delay: 200
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#0a0a0a] text-white relative overflow-hidden opacity-0">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                {/* Text Content */}
                <div ref={textRef} className="w-full md:w-1/2 z-10">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        Crafting Digital <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Realities</span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-6">
                        I&apos;m Gani Gustio, a creative developer obsessed with the intersection of design and technology.
                        I don&apos;t just build websites; I engineer immersive experiences that leave a lasting impact.
                    </p>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                        With a background in both UI design and full-stack development, I bridge the gap between aesthetic
                        vision and technical execution. My work is defined by fluid animations, robust architecture, and
                        pixel-perfect detail.
                    </p>
                </div>

                {/* Visual/Image Placeholder */}
                <div ref={imageRef} className="w-full md:w-1/2 relative">
                    <div className="relative w-full aspect-[3/4] md:aspect-square bg-gradient-to-tr from-neutral-800 to-neutral-900 rounded-2xl overflow-hidden border border-white/5">
                        {/* Abstract Art visual */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(56,189,248,0.1),_transparent_50%)]"></div>
                            <div className="absolute top-1/2 left-1/2 w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 border border-white/5 rounded-full"></div>
                            <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 border border-white/5 rounded-full"></div>
                            <div className="absolute top-1/2 left-1/2 w-[100%] h-[100%] -translate-x-1/2 -translate-y-1/2 border border-white/5 rounded-full"></div>
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-9xl font-bold text-white/5 select-none">GG</span>
                        </div>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-500/20 backdrop-blur-xl rounded-full z-20"></div>
                </div>
            </div>
        </section>
    );
}
