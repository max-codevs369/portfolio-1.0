'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { Hexagon, Triangle, Circle, Square, Box, Layers } from 'lucide-react';

const clients = [
    { name: 'Acme Corp', icon: <Hexagon size={40} /> },
    { name: 'Globex', icon: <Triangle size={40} /> },
    { name: 'Soylent', icon: <Circle size={40} /> },
    { name: 'Initech', icon: <Square size={40} /> },
    { name: 'Umbrella', icon: <Box size={40} /> },
    { name: 'Stark', icon: <Layers size={40} /> },
];

export default function Clients() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && containerRef.current) {
                    animate(containerRef.current.children, {
                        opacity: [0, 1],
                        scale: [0.5, 1],
                        delay: stagger(100),
                        duration: 800,
                        easing: 'easeOutBack'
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

                const decorations = document.querySelectorAll('.clients-deco');
                decorations.forEach((el: Element, i) => {
                    const speed = (i + 1) * 20;
                    animate(el as HTMLElement, {
                        translateY: (progress - 0.5) * speed,
                        rotate: (progress - 0.5) * 45,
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
        <section className="py-24 bg-[#050505] text-white border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl clients-deco pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-purple-500/5 rounded-full blur-xl clients-deco pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
                <p className="text-gray-500 mb-12 uppercase tracking-widest text-sm font-semibold">Trusted by Innovative Companies</p>

                <div ref={containerRef} className="flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-0">
                    {clients.map((client, index) => (
                        <div key={index} className="group flex flex-col items-center gap-4 opacity-0 text-gray-600 hover:text-white transition-colors duration-500 cursor-pointer">
                            <div className="group-hover:scale-110 transition-transform duration-500">
                                {client.icon}
                            </div>
                            <span className="text-sm font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -bottom-8">
                                {client.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
