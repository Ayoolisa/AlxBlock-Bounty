import React, { useState } from 'react';
import { LogoIcon } from './icons';

export const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#how-it-works" },
        { name: "Use Case", href: "#use-case" },
        { name: "Community", href: "#community" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-stone-950/80 backdrop-blur-sm border-b border-stone-800">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#home" className="flex items-center gap-2">
                        <LogoIcon />
                        <span className="font-bold text-xl">AIxBlock</span>
                    </a>
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (
                            <a key={link.name} href={link.href} className="text-sm font-medium text-stone-400 hover:text-white transition-colors">
                                {link.name}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-4">
                        <a href="https://app.aixblock.io" target="_blank" rel="noopener noreferrer" className="hidden sm:block bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-500 transition-colors">
                            Launch App
                        </a>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-stone-900">
                    <nav className="flex flex-col px-6 pb-4 pt-2">
                        {navLinks.map(link => (
                            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="py-2 text-stone-300 hover:text-white">
                                {link.name}
                            </a>
                        ))}
                         <a href="https://app.aixblock.io" target="_blank" rel="noopener noreferrer" className="mt-2 bg-blue-600 text-white text-center font-semibold px-4 py-2 rounded-md hover:bg-blue-500 transition-colors">
                            Launch App
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};