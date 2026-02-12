'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const testimonials = [
    { quote: "Gani's work is simply world-class. He transformed our vision into a stunning reality.", author: "Sarah Jenkins, CEO", company: "Lumina" },
    { quote: "The attention to detail and fluid animations made our site stand out from the competition.", author: "David Chen, CTO", company: "Nebula" },
    { quote: "Professional, creative, and incredibly talented. A joy to work with.", author: "Emily Rodriguez, Director", company: "Aether" },
];

export default function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && containerRef.current) {
                    animate(containerRef.current.children, {
                        translateY: [50, 0],
                        opacity: [0, 1],
                        delay: stagger(150),
                        easing: 'easeOutCubic',
                        duration: 1000
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        // Parallax Logic
        const handleScroll = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                const bgQuotes = document.querySelectorAll('.parallax-quote');
                bgQuotes.forEach((quote: Element, i) => {
                    const speed = (i + 1) * 40;
                    animate(quote as HTMLElement, {
                        translateY: (progress - 0.5) * speed,
                        rotate: (progress - 0.5) * 20,
                        duration: 0,
                        easing: 'linear'
                    });
                });
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        if (containerRef.current) observer.observe(containerRef.current);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section className="py-32 px-6 md:px-12 bg-[#0a0a0a] text-white relative overflow-hidden">
            {/* Background Parallax Elements */}
            <div className="absolute top-10 left-10 text-9xl text-white/5 font-serif parallax-quote pointer-events-none">&quot;</div>
            <div className="absolute bottom-10 right-10 text-9xl text-white/5 font-serif parallax-quote pointer-events-none">&quot;</div>

            <div className="max-w-7xl mx-auto relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">Words from Clients</h2>

                <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="p-8 border border-white/5 bg-neutral-900/30 rounded-2xl relative opacity-0">
                            <div className="absolute top-6 left-6 text-6xl text-indigo-500/20 font-serif leading-none">&quot;</div>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10 pt-4">
                                {t.quote}
                            </p>
                            <div>
                                <h4 className="font-bold text-white">{t.author}</h4>
                                <p className="text-sm text-gray-500">{t.company}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
