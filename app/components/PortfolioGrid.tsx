'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const projects = [
    { id: 1, title: 'Lumina Interface', category: 'UI Engineering', image: 'bg-gradient-to-br from-indigo-500 to-purple-600' },
    { id: 2, title: 'Nebula Dashboard', category: 'Data Visualization', image: 'bg-gradient-to-br from-blue-500 to-teal-400' },
    { id: 3, title: 'Aether Commerce', category: 'Full Stack', image: 'bg-gradient-to-br from-emerald-500 to-cyan-600' },
    { id: 4, title: 'Zenith App', category: 'Mobile Experience', image: 'bg-gradient-to-br from-orange-400 to-pink-500' },
    { id: 5, title: 'Pulse Branding', category: 'Identity Design', image: 'bg-gradient-to-br from-rose-500 to-red-600' },
    { id: 6, title: 'Echo System', category: 'Design System', image: 'bg-gradient-to-br from-slate-600 to-slate-800' },
];

export default function PortfolioGrid() {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Intersection Observer to trigger animation when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && gridRef.current) {
                    animate(gridRef.current.children, {
                        opacity: [0, 1],
                        translateY: [50, 0],
                        delay: stagger(100),
                        easing: 'easeOutCubic',
                        duration: 800
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (gridRef.current) {
            observer.observe(gridRef.current);
        }

        // Parallax Background Logic
        const handleScroll = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                // Animate background shapes
                const shapes = sectionRef.current.querySelectorAll('.parallax-shape');
                shapes.forEach((shape: Element, i) => {
                    const speed = (i + 1) * 20;
                    const yPos = (progress - 0.5) * speed;
                    animate(shape as HTMLElement, {
                        translateY: yPos,
                        duration: 0,
                        easing: 'linear'
                    });
                });
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] text-white overflow-hidden relative">
            {/* Parallax Shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl parallax-shape pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl parallax-shape pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Selected Works</h2>
                    <p className="text-gray-400 mt-4 md:mt-0 max-w-md text-right">A collection of digital experiences crafted with precision and passion.</p>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                    {projects.map((project) => (
                        <div key={project.id} className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-900 cursor-pointer">
                            {/* Image Placeholder */}
                            <div className={`absolute inset-0 ${project.image} opacity-80 transition-transform duration-700 group-hover:scale-105`}></div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                <p className="text-xs font-mono text-indigo-300 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">{project.category}</p>
                                <h3 className="text-2xl font-bold text-white group-hover:text-white transition-colors">{project.title}</h3>
                            </div>

                            {/* Top Right Arrow */}
                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 ease-out">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
