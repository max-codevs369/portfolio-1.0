'use client';

import { useState, useRef, useEffect } from 'react';
import { animate } from 'animejs';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    { question: "What is your typical process?", answer: "We start with a discovery phase to understand your needs, followed by strategy, design, development, and launch. We maintain transparent communication throughout." },
    { question: "How long does a project take?", answer: "It depends on scope. A simple site might take 2-4 weeks, while complex applications can take 3+ months. We'll provide a detailed timeline during discovery." },
    { question: "Do you offer post-launch support?", answer: "Absolutely. We offer various maintenance packages to ensure your digital product remains secure, up-to-date, and performant." },
    { question: "What technologies do you use?", answer: "We specialize in modern stacks like React, Next.js, Node.js, and TailwindCSS, but we pick the right tools for each specific problem." }
];

export default function FAQ() {
    const sectionRef = useRef<HTMLElement>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        // Entrance Animation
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

        // Parallax Logic
        const handleScroll = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                const decorations = sectionRef.current.querySelectorAll('.faq-deco');
                decorations.forEach((el: Element, i) => {
                    const speed = (i + 1) * 30;
                    animate(el as HTMLElement, {
                        translateY: (progress - 0.5) * speed,
                        duration: 0,
                        easing: 'linear'
                    });
                });
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        // Accordion Animation
        contentRefs.current.forEach((el, index) => {
            if (!el) return;

            if (index === openIndex) {
                animate(el, {
                    height: [0, el.scrollHeight],
                    opacity: [0, 1],
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            } else {
                animate(el, {
                    height: 0,
                    opacity: 0,
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            }
        });
    }, [openIndex]);

    return (
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] text-white opacity-0">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Common Questions</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-white/10 rounded-xl bg-neutral-900/30 overflow-hidden">
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="text-lg md:text-xl font-medium">{faq.question}</span>
                                {openIndex === index ? <Minus size={20} className="text-indigo-500" /> : <Plus size={20} className="text-gray-400" />}
                            </button>

                            <div
                                ref={el => { contentRefs.current[index] = el }}
                                className="h-0 overflow-hidden"
                            >
                                <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
