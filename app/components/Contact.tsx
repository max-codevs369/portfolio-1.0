'use client';

import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate network request
        setTimeout(() => {
            setFormStatus('success');
        }, 1500);
    };

    useEffect(() => {
        // Basic intersection observer for fade in
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && containerRef.current) {
                    animate(containerRef.current.children, {
                        translateY: [30, 0],
                        opacity: [0, 1],
                        delay: (el, i) => i * 100,
                        easing: 'easeOutExpo',
                        duration: 1000
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        // Parallax
        const handleScroll = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                const bg = sectionRef.current.querySelector('.contact-bg');
                if (bg) {
                    animate(bg as HTMLElement, {
                        translateY: (progress - 0.5) * 30,
                        duration: 0,
                        easing: 'linear'
                    });
                }
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-[#050505] text-white relative overflow-hidden border-t border-white/10">
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent contact-bg pointer-events-none"></div>
            <div ref={containerRef} className="max-w-4xl mx-auto text-center relative z-10">
                <p className="text-indigo-400 font-mono mb-6 text-sm tracking-widest uppercase">What&apos;s Next?</p>
                <h2 className="text-5xl md:text-8xl font-bold leading-tight mb-12 max-w-4xl">
                    Let&apos;s create something <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">extraordinary</span>.
                </h2>

                <div className="w-full max-w-2xl mx-auto glass-effect p-8 rounded-3xl text-left relative overflow-hidden">
                    {formStatus === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                            <p className="text-gray-400">I&apos;ll get back to you as soon as possible.</p>
                            <button onClick={() => setFormStatus('idle')} className="mt-8 text-indigo-400 hover:text-white transition-colors text-sm">Send another message</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400 ml-1">Name</label>
                                    <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400 ml-1">Email</label>
                                    <input required type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 ml-1">Message</label>
                                <textarea required rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all" placeholder="Tell me about your project..."></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={formStatus === 'submitting'}
                                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-4 rounded-xl hover-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-indigo-500/50"
                            >
                                {formStatus === 'submitting' ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : 'Send Message'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
