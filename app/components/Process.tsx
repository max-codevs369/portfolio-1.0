'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

const steps = [
    { id: '01', title: 'Discovery', description: 'Understanding your vision, goals, and target audience.' },
    { id: '02', title: 'Strategy', description: 'Crafting a roadmap for success and defining technical requirements.' },
    { id: '03', title: 'Design', description: 'Creating high-fidelity prototypes and fluid user interfaces.' },
    { id: '04', title: 'Development', description: 'Writing clean, performant code to bring designs to life.' },
    { id: '05', title: 'Launch', description: 'Testing, deploying, and ensuring a flawless go-live experience.' },
];

export default function Process() {
    const sectionRef = useRef<HTMLElement>(null);
    const stepsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !stepsRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            // Check if section is in view
            if (rect.top < viewHeight && rect.bottom > 0) {
                const children = Array.from(stepsRef.current.children) as HTMLElement[];

                children.forEach((step, index) => {
                    const stepRect = step.getBoundingClientRect();
                    // Calculate visibility of each step individually
                    // 0 = below view, 1 = fully in view (centered ish)

                    const start = viewHeight * 0.8; // Trigger when element is 80% down viewport
                    const end = viewHeight * 0.2; // Fully active when 20% down

                    let progress = (start - stepRect.top) / (start - end);
                    progress = Math.max(0, Math.min(1, progress));

                    // Animate opacity and scale based on visibility
                    animate(step, {
                        opacity: 0.2 + (progress * 0.8),
                        scale: 0.9 + (progress * 0.1),
                        translateX: (1 - progress) * -20,
                        duration: 0,
                        easing: 'linear'
                    });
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
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] text-white opacity-0">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
                <div className="md:w-1/3 sticky top-32 self-start h-fit">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Workflow</h2>
                    <p className="text-gray-400">
                        A proven methodology for delivering exceptional results, every single time.
                    </p>
                </div>

                <div ref={stepsRef} className="md:w-2/3 flex flex-col gap-12">
                    {steps.map((step) => (
                        <div key={step.id} className="group p-8 border-l-2 border-neutral-800 hover:border-indigo-500 transition-colors opacity-20">
                            <span className="text-4xl font-bold text-neutral-700 group-hover:text-indigo-500 transition-colors mb-4 block">{step.id}</span>
                            <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
