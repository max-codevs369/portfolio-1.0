'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { Palette, Terminal, Fingerprint, Zap, Brain, Smartphone, Cloud, Megaphone, Shield, Activity, ShoppingBag, Search } from 'lucide-react';

const services = [
    { title: 'UI/UX Design', description: 'Crafting intuitive interfaces that delight users.', icon: <Palette size={48} /> },
    { title: 'Web Development', description: 'Building fast, scalable, and secure web applications.', icon: <Terminal size={48} /> },
    { title: 'Brand Identity', description: 'Defining the visual language of your business.', icon: <Fingerprint size={48} /> },
    { title: 'Motion Design', description: 'Adding life to your digital products with fluid animation.', icon: <Zap size={48} /> },
    { title: 'AI Integration', description: 'Implementing smart solutions with machine learning.', icon: <Brain size={48} /> },
    { title: 'App Development', description: 'Creating seamless mobile experiences for iOS and Android.', icon: <Smartphone size={48} /> },
    { title: 'Cloud Solutions', description: 'Deploying robust and scalable infrastructure.', icon: <Cloud size={48} /> },
    { title: 'Digital Marketing', description: 'Scaling your reach with data-driven strategies.', icon: <Megaphone size={48} /> },
    { title: 'Security Audits', description: 'Ensuring your digital assets are safe and protected.', icon: <Shield size={48} /> },
    { title: 'Data Analytics', description: 'Unlocking insights from your business data.', icon: <Activity size={48} /> },
    { title: 'E-commerce', description: 'Building powerful online stores that convert.', icon: <ShoppingBag size={48} /> },
    { title: 'SEO Optimization', description: 'Improving your visibility in search engine results.', icon: <Search size={48} /> },
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !cardsRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight && rect.bottom > 0) {
                // Calculate progress
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);

                // Parallax effect on cards: odd cards move up, even cards move down relative to scroll
                const cards = Array.from(cardsRef.current.children) as HTMLElement[];

                cards.forEach((card, index) => {
                    const speed = index % 2 === 0 ? 30 : -30;
                    const yPos = (progress - 0.5) * speed;
                    card.style.transform = `translateY(${yPos}px)`;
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
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Expertise</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Comprehensive solutions for the modern web.
                    </p>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="card-3d glass-effect rounded-3xl p-8 group cursor-pointer">
                            <div className="flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/50">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-500 transition-all duration-300">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
