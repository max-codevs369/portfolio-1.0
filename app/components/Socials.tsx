'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { Github, Twitter, Linkedin, Instagram, Dribbble } from 'lucide-react';

const socials = [
    { name: 'My GitHub', icon: <Github size={32} />, url: '#' },
    { name: 'Twitter', icon: <Twitter size={32} />, url: '#' },
    { name: 'LinkedIn', icon: <Linkedin size={32} />, url: '#' },
    { name: 'Instagram', icon: <Instagram size={32} />, url: '#' },
    { name: 'Dribbble', icon: <Dribbble size={32} />, url: '#' },
];

export default function Socials() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && containerRef.current) {
                    animate(containerRef.current.children, {
                        translateY: [100, 0],
                        opacity: [0, 1],
                        delay: stagger(100),
                        duration: 800,
                        easing: 'easeOutExpo'
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        if (containerRef.current) observer.observe(containerRef.current);

        return () => observer.disconnect();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const target = e.currentTarget;
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        animate(target, {
            translateX: x * 0.2, // Magnetic strength
            translateY: y * 0.2,
            duration: 800,
            easing: 'easeOutElastic(1, .8)'
        });
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        animate(e.currentTarget, {
            translateX: 0,
            translateY: 0,
            duration: 600,
            easing: 'easeOutElastic(1, .8)'
        });
    };

    return (
        <section id="socials" className="py-24 px-6 md:px-12 bg-[#050505] text-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">Connect</h2>

                <div ref={containerRef} className="flex flex-wrap justify-center gap-4 md:gap-8">
                    {socials.map((social, index) => (
                        <a
                            key={index}
                            href={social.url}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            className="group relative px-8 py-6 rounded-2xl bg-neutral-900 border border-white/5 hover:bg-neutral-800 transition-colors duration-300 flex items-center gap-4 overflow-hidden"
                        >
                            <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">{social.icon}</span>
                            <span className="relative z-10 text-xl font-medium">{social.name}</span>
                            <div className="absolute inset-0 bg-indigo-600/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
