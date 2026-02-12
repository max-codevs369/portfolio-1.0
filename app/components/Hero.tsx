'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

export default function Hero() {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const shapesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Text Reveal Animation
        if (titleRef.current) {
            const spans = titleRef.current.querySelectorAll('span');
            spans.forEach(span => {
                const isGradient = span.classList.contains('gradient-text');
                const text = span.innerText;
                span.innerHTML = text
                    .split('')
                    .map((char) => `<span class='inline-block letter relative ${isGradient ? 'text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500' : ''}'>${char === ' ' ? '&nbsp;' : char}</span>`)
                    .join('');
            });

            animate(titleRef.current.querySelectorAll('.letter'), {
                translateY: [100, 0],
                translateZ: 0,
                opacity: [0, 1],
                easing: 'easeOutExpo',
                duration: 1400,
                delay: stagger(30, { start: 300 }),
            });

            // Fade in the whole title container
            animate(titleRef.current, {
                opacity: [0, 1],
                duration: 500,
                easing: 'easeOutQuad'
            });
        }

        // Subtitle Fade In
        if (subtitleRef.current) {
            animate(subtitleRef.current, {
                opacity: [0, 1],
                translateY: [20, 0],
                easing: 'easeOutQuad',
                duration: 1000,
                delay: 1000
            });
        }

        // Floating Shapes
        if (shapesRef.current) {
            const shapes = shapesRef.current.children;
            for (let i = 0; i < shapes.length; i++) {
                animate(shapes[i], {
                    translateX: () => (Math.random() * 20 - 10) + 'rem',
                    translateY: () => (Math.random() * 20 - 10) + 'rem',
                    rotate: () => Math.random() * 360,
                    scale: [0.8, 1.2],
                    opacity: [0.1, 0.3],
                    duration: () => 10000 + Math.random() * 5000,
                    easing: 'easeInOutSine',
                    loop: true,
                    direction: 'alternate',
                });
            }
        }
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] text-white selection:bg-indigo-500 selection:text-white">
            {/* Abstract Background Shapes */}
            <div ref={shapesRef} className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-900/20 rounded-full blur-[100px] mix-blend-screen"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[35vw] h-[35vw] bg-purple-900/20 rounded-full blur-[100px] mix-blend-screen"></div>
                <div className="absolute top-[20%] right-[10%] w-[20vw] h-[20vw] bg-blue-900/10 rounded-full blur-[80px] mix-blend-screen"></div>
            </div>

            <div className="z-10 text-center relative px-4">
                <div className="overflow-hidden mb-2">
                    <h1 className="text-6xl md:text-9xl font-bold leading-tight mb-8 opacity-0" ref={titleRef}>
                        <span className="block">Gani</span>
                        <span className="block gradient-text">Gustio</span>
                    </h1>
                </div>
                <div className="overflow-hidden">
                    <p ref={subtitleRef} className="text-lg md:text-2xl text-gray-400 font-medium tracking-wide opacity-0 uppercase">
                        Creative Developer & Digital Artisan
                    </p>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}
