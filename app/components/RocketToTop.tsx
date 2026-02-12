'use client';

import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ArrowUp } from 'lucide-react';

export default function RocketToTop() {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isLaunching, setIsLaunching] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
            if (!isLaunching) {
                setIsVisible(window.scrollY > 300);
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!buttonRef.current || !isVisible || isLaunching) return;

            const rect = buttonRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

            if (dist < 100) {
                const moveX = (e.clientX - centerX) * 0.3;
                const moveY = (e.clientY - centerY) * 0.3;

                buttonRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
            } else {
                buttonRef.current.style.transform = 'translate(0, 0)';
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [isVisible, isLaunching]);

    const scrollToTop = () => {
        if (!buttonRef.current || isLaunching) return;

        setIsLaunching(true);

        // Rocket Launch Animation
        animate(buttonRef.current, {
            translateY: [-20, -1000],
            opacity: [1, 0],
            rotate: [0, 15, -15, 0],
            easing: 'easeInExpo',
            duration: 800,
            complete: () => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                setIsLaunching(false);
                setIsVisible(false);
                // Reset rocket position and opacity for next time
                if (buttonRef.current) {
                    buttonRef.current.style.transform = 'translateY(0px)';
                    buttonRef.current.style.opacity = '1';
                }
            }
        });

        // Add shake effect to screen
        animate(document.body, {
            translateX: [0, 10, -10, 10, -10, 0],
            duration: 400,
            easing: 'easeInOutQuad'
        });
    };

    if (!isVisible && scrollProgress < 1) return null;

    return (
        <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
            <button
                ref={buttonRef}
                onClick={scrollToTop}
                className="relative w-16 h-16 flex items-center justify-center glass-effect rounded-full group cursor-none pointer-events-auto overflow-hidden shadow-2xl hover:shadow-indigo-500/50"
            >
                {/* Scroll Progress Ring */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                        cx="32"
                        cy="32"
                        r="30"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                        fill="transparent"
                    />
                    <circle
                        cx="32"
                        cy="32"
                        r="30"
                        stroke="url(#gradient)"
                        strokeWidth="3"
                        fill="transparent"
                        strokeDasharray="188.5"
                        strokeDashoffset={188.5 - (188.5 * scrollProgress) / 100}
                        className="transition-all duration-300"
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#818cf8" />
                            <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Arrow Icon */}
                <ArrowUp className="w-6 h-6 text-white group-hover:-translate-y-1 transition-transform duration-300" />

                {/* Rocket Flame Hover Effect */}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0 bg-gradient-to-t from-orange-500 to-transparent group-hover:h-4 transition-all duration-300 rounded-full blur-sm opacity-0 group-hover:opacity-100" />
            </button>
        </div>
    );
}
