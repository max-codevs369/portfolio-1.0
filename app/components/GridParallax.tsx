'use client';

import { useEffect, useRef } from 'react';

export default function GridParallax() {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!gridRef.current) return;

            const scrollY = window.scrollY;
            const speed = 0.5; // Parallax speed multiplier

            // Move grid at different speed than scroll
            gridRef.current.style.transform = `translateY(${scrollY * speed}px)`;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            ref={gridRef}
            className="fixed inset-0 pointer-events-none z-0 opacity-30"
            style={{
                backgroundImage: `
                    linear-gradient(to right, rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px',
                transform: 'translateY(0px)',
                willChange: 'transform'
            }}
        />
    );
}
