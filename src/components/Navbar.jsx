import React, { useState, useEffect } from 'react';
import { navIcons } from '#constants';
import dayjs from 'dayjs';

// Simple mapping for navigation
const navLinks = [
    { id: 'finder', name: 'Projects' },
    { id: 'terminal', name: 'Skills' },
    { id: 'resume', name: 'Resume' },
    { id: 'contact', name: 'Contact' }
];

const Navbar = ({ onOpenApp }) => {
    const [time, setTime] = useState(dayjs());

    useEffect(() => {
        const interval = setInterval(() => setTime(dayjs()), 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <nav className="fixed top-0 w-full h-8 bg-black/20 backdrop-blur-md border-b border-white/5 select-none z-[10000] flex items-center justify-between px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-black/30">
            {/* Left Side: Apple + Links */}
            <div className="flex items-center gap-4">
                <div
                    className="hover:bg-white/20 px-3 py-1 rounded cursor-pointer transition-colors"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.79-1.31.02-2.3-1.23-3.17-2.47-2.28-3.26-2.01-8.15 1.5-9.67 1.63-.74 2.92-.12 4.02-.12 1.05 0 2.22-.72 3.82-.67 1.34.06 2.51.68 3.32 1.62-2.92 1.4-2.43 5.4 1.12 6.84zm-3-13.6c.66-1.12 1.05-2.61.88-4-1.36.08-3.03.95-3.96 2.05-.75.88-1.36 2.3-.98 3.65 1.57.12 3.33-.67 4.06-1.7z" /></svg>
                </div>

                <div className="font-bold hidden sm:block">Aryan's Portfolio</div>

                {/* Functional Navigation Links behaving like Menus */}
                <ul className="flex items-center gap-1">
                    {navLinks.map((link) => (
                        <li
                            key={link.id}
                            onClick={onOpenApp ? () => onOpenApp(link.id) : undefined}
                            className="px-3 py-1 rounded hover:bg-white/20 cursor-pointer transition-colors"
                        >
                            {link.name}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Side: Status Icons + Time */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 hidden sm:flex opacity-90">
                    {navIcons.map(({ id, img }) => (
                        <img key={id} src={img} className="w-4 h-4 invert filter" alt={`icon-${id}`} />
                    ))}
                </div>

                <div className="hover:bg-white/20 px-3 py-1 rounded cursor-pointer transition-colors font-roboto whitespace-nowrap">
                    {time.format('ddd MMM D h:mm A')}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
