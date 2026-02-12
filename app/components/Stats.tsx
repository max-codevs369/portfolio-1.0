'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

const stats = [
    { label: 'Years Experience', value: 5, suffix: '+' },
    { label: 'Projects Completed', value: 50, suffix: '+' },
    { label: 'Client Satisfaction', value: 100, suffix: '%' },
    { label: 'Awards Won', value: 12, suffix: '' },
];

export default function Stats() {
    const sectionRef = useRef<HTMLElement>(null);
    const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate Section Entrance
                    if (sectionRef.current) {
                        animate(sectionRef.current, {
                            opacity: [0, 1],
                            translateY: [30, 0],
                            duration: 1000,
                            easing: 'easeOutQuad'
                        });
                    }

                    // Animate Numbers
                    stats.forEach((stat, index) => {
                        const el = numberRefs.current[index];
                        if (!el) return;

                        const counter = { val: 0 };

                        animate(counter, {
                            val: stat.value,
                            round: 1,
                            duration: 2000,
                            easing: 'easeOutExpo',
                            update: () => {
                                if (el) el.innerText = counter.val.toString();
                            }
                        });
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-[#050505] text-white opacity-0">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600 mb-2 font-mono">
                            <span ref={el => { numberRefs.current[index] = el }}>0</span>{stat.suffix}
                        </div>
                        <p className="text-gray-400 text-sm md:text-base uppercase tracking-wider">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
