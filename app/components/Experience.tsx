'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

const experiences = [
    { year: '2025 - Present', role: 'Senior Developer', company: 'TechNova', description: 'Leading frontend architecture and design systems.' },
    { year: '2023 - 2025', role: 'Creative Technologist', company: 'Studio Flux', description: 'Building immersive web experiences for global brands.' },
    { year: '2021 - 2023', role: 'Frontend Engineer', company: 'WebFlows', description: 'Developing scalable React applications.' },
];

export default function Experience() {
    const sectionRef = useRef<HTMLElement>(null);
    const timelineLineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !timelineLineRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                // Calculate progress
                const progress = Math.min(1, Math.max(0, (viewHeight - rect.top) / (viewHeight + rect.height)));

                // Animate timeline line height/scale based on scroll
                animate(timelineLineRef.current, {
                    scaleY: progress * 1.5, // Grow the line
                    opacity: progress,
                    duration: 0,
                    easing: 'linear'
                });
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && sectionRef.current) {
                    animate(sectionRef.current, {
                        opacity: [0, 1],
                        translateY: [50, 0],
                        easing: 'easeOutQuad',
                        duration: 1000
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] text-white relative opacity-0">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">Journey</h2>

                <div className="relative">
                    {/* Timeline Line */}
                    <div ref={timelineLineRef} className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-500 origin-top transform md:-translate-x-1/2"></div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className={`flex flex-col md:flex-row gap-8 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                {/* Dot */}
                                <div className="absolute left-0 md:left-1/2 w-10 h-10 bg-[#050505] border-2 border-indigo-500 rounded-full z-10 flex items-center justify-center transform md:-translate-x-1/2">
                                    <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                                </div>

                                {/* Content */}
                                <div className="ml-12 md:ml-0 md:w-1/2 p-6 bg-neutral-900/40 border border-white/5 rounded-xl hover:border-indigo-500/50 transition-colors">
                                    <span className="text-indigo-400 font-mono text-sm mb-2 block">{exp.year}</span>
                                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                                    <p className="text-gray-400 text-sm mb-4">{exp.company}</p>
                                    <p className="text-gray-300 leading-relaxed text-sm">{exp.description}</p>
                                </div>

                                <div className="hidden md:block md:w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
