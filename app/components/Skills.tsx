'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

const skills = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'WebGL', 'Three.js', 'TailwindCSS', 'GraphQL',
    'PostgreSQL', 'AWS', 'Figma', 'Blender', 'Python', 'Rust', 'Docker', 'Kubernetes'
];

export default function Skills() {
    const containerRef = useRef<HTMLElement>(null);
    const row1Ref = useRef<HTMLDivElement>(null);
    const row2Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Continuous Marquee Animation
        const animateMarquee = (target: HTMLElement, direction: 'normal' | 'reverse') => {
            // Duplicate content for seamless loop is handled in render by rendering list twice

            // We need to determine width to animate
            const width = target.scrollWidth / 2; // Assuming content is doubled

            animate(target, {
                translateX: direction === 'normal' ? [0, -width] : [-width, 0],
                duration: 20000,
                ease: 'linear',
                loop: true
            });
        };

        if (row1Ref.current) animateMarquee(row1Ref.current, 'normal');
        if (row2Ref.current) animateMarquee(row2Ref.current, 'reverse');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && containerRef.current) {
                    animate(containerRef.current, {
                        opacity: [0, 1],
                        translateY: [50, 0],
                        easing: 'easeOutQuad',
                        duration: 1000
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (containerRef.current) observer.observe(containerRef.current);

        return () => observer.disconnect();

    }, []);

    return (
        <section ref={containerRef} className="py-24 bg-[#0a0a0a] text-white overflow-hidden relative opacity-0">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
                <p className="text-gray-400">Tools and technologies I use to build the future.</p>
            </div>

            <div className="flex flex-col gap-12">
                {/* Row 1 */}
                <div className="relative w-full overflow-hidden">
                    <div ref={row1Ref} className="flex gap-8 whitespace-nowrap w-max">
                        {[...skills, ...skills].map((skill, index) => (
                            <div key={`r1-${index}`} className="px-8 py-4 bg-neutral-900/50 border border-white/5 rounded-full text-xl md:text-2xl font-mono text-gray-300 hover:text-white hover:border-indigo-500/50 transition-colors">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Row 2 */}
                <div className="relative w-full overflow-hidden">
                    <div ref={row2Ref} className="flex gap-8 whitespace-nowrap w-max">
                        {[...skills.reverse(), ...skills.reverse()].map((skill, index) => (
                            <div key={`r2-${index}`} className="px-8 py-4 bg-neutral-900/50 border border-white/5 rounded-full text-xl md:text-2xl font-mono text-gray-300 hover:text-white hover:border-indigo-500/50 transition-colors">
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gradient fade overlay */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none"></div>
        </section>
    );
}
