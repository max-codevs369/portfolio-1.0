'use client';

import { useEffect, useRef } from 'react';

export default function Cursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            if (cursorRef.current && trailerRef.current) {
                // Main dot follows instantly
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;

                // Trailer follows with CSS transition (no anime.js)
                trailerRef.current.style.left = `${e.clientX - 16}px`; // Center the 32px circle
                trailerRef.current.style.top = `${e.clientY - 16}px`;
            }
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    return (
        <>
            <div ref={cursorRef} className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-exclusion" style={{ transform: 'translate(-50%, -50%)' }}></div>
            <div ref={trailerRef} className="fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[9998] mix-blend-exclusion opacity-50 transition-all duration-150 ease-out"></div>
        </>
    );
}
