'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { ArrowRight } from 'lucide-react';

export default function CallToAction() {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !bgRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                // Parallax background
                animate(bgRef.current, {
                    translateY: (progress - 0.5) * 100,
                    duration: 0,
                    easing: 'linear'
                });
            }
        };

        // Entrance Animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && contentRef.current) {
                    animate(contentRef.current, {
                        opacity: [0, 1],
                        scale: [0.9, 1],
                        easing: 'easeOutElastic(1, .6)',
                        duration: 1200
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        if (contentRef.current) observer.observe(contentRef.current);

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-48 px-6 md:px-12 relative overflow-hidden flex items-center justify-center">
            {/* Background with Parallax */}
            <div className="absolute inset-0 z-0">
                <div ref={bgRef} className="absolute inset-[-20%] bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-40 scale-125"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_100%)]"></div>
            </div>

            <div ref={contentRef} className="relative z-10 text-center max-w-4xl mx-auto opacity-0">
                <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-white">
                    Ready to Ignite?
                </h2>
                <p className="text-xl md:text-2xl text-gray-300 mb-12">
                    Let&apos;s build something extraordinary together.
                </p>

                <button className="group px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 flex items-center gap-2 mx-auto">
                    Start a Project
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </section>
    );
}
