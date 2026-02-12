'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: '$2,500',
        description: 'Perfect for landing pages and small business sites.',
        features: ['Custom Design', 'Responsive Layout', 'Basic SEO', '1 Week Support'],
        highlight: false
    },
    {
        name: 'Professional',
        price: '$5,000',
        description: 'Ideal for growing businesses needing dynamic features.',
        features: ['Advanced Animations', 'CMS Integration', 'Performance Optimization', '1 Month Support', 'Analytics Setup'],
        highlight: true
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'Full-scale web applications and digital products.',
        features: ['Scalable Architecture', 'Custom Backend', 'Security Audits', '3 Months Support', 'Dedicated Manager', '24/7 Priority'],
        highlight: false
    }
];

export default function Pricing() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && cardsRef.current && sectionRef.current) {
                    // Animate Title
                    animate(sectionRef.current.children[0], {
                        opacity: [0, 1],
                        translateY: [-20, 0],
                        duration: 800,
                        easing: 'easeOutQuad'
                    });

                    // Animate Cards
                    animate(cardsRef.current.children, {
                        opacity: [0, 1],
                        translateY: [100, 0],
                        delay: stagger(200),
                        duration: 1000,
                        easing: 'easeOutElastic(1, .8)'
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

                const bgShape = sectionRef.current.querySelector('.pricing-bg');
                if (bgShape) {
                    animate(bgShape as HTMLElement, {
                        translateY: (progress - 0.5) * 50,
                        rotate: (progress - 0.5) * 10,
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
        <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-[#050505] text-white relative overflow-hidden">
            {/* Parallax Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-500/5 to-purple-500/5 rounded-full blur-3xl pricing-bg pointer-events-none"></div>

            <div className="text-center mb-24 opacity-0 relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Investment</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Transparent pricing for exceptional value. Choose the plan that fits your vision.
                </p>
            </div>

            <div ref={cardsRef} className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {plans.map((plan, index) => (
                    <div key={index} className={`p-8 rounded-3xl border transition-all duration-300 relative group
                ${plan.highlight
                            ? 'bg-neutral-900/80 border-indigo-500 shadow-[0_0_50px_rgba(99,102,241,0.15)] md:-mt-8 md:mb-8 z-10'
                            : 'bg-neutral-900/40 border-white/10 hover:border-white/20 hover:bg-neutral-900/60'
                        }
                opacity-0
            `}>
                        {plan.highlight && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-indigo-500 rounded-full text-xs font-bold uppercase tracking-wider text-white">
                                Most Popular
                            </div>
                        )}

                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="text-4xl md:text-5xl font-bold mb-4 font-mono">{plan.price}</div>
                        <p className="text-gray-400 text-sm mb-8 h-10">{plan.description}</p>

                        <ul className="space-y-4 mb-8">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                    <Check size={16} className={plan.highlight ? 'text-indigo-400' : 'text-gray-500'} />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300
                    ${plan.highlight
                                ? 'bg-white text-black hover:bg-gray-200'
                                : 'bg-white/5 hover:bg-white/10 border border-white/5'
                            }
                `}>
                            Choose Plan
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
