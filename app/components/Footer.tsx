'use client';

export default function Footer() {
    return (
        <footer className="py-12 px-6 md:px-12 bg-black text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">Gani Gustio</h3>
                    <p className="text-gray-500 text-sm">Creative Developer & Digital Artisan</p>
                </div>

                <div className="flex gap-8 text-sm text-gray-400">
                    <a href="#" className="hover:text-white transition-colors">Home</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#portfolio" className="hover:text-white transition-colors">Works</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>

                <div className="text-gray-600 text-xs font-mono">
                    © {new Date().getFullYear()} All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}
