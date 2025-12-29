import React, { useState, useEffect } from 'react';

const quotes = [
    "The only way to do great work is to love what you do. – Steve Jobs",
    "Believe you can and you're halfway there. – Theodore Roosevelt",
    "It does not matter how slowly you go as long as you do not stop. – Confucius",
    "Your time is limited, don't waste it living someone else's life. – Steve Jobs",
    "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
    "Don't watch the clock; do what it does. Keep going. – Sam Levenson",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
    "Code is like humor. When you have to explain it, it’s bad. – Cory House",
    "Simplicity is the soul of efficiency. – Austin Freeman"
];

const QuoteWidget = () => {
    const [currentQuote, setCurrentQuote] = useState(quotes[0]);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false); // Fade out
            setTimeout(() => {
                const randomIndex = Math.floor(Math.random() * quotes.length);
                setCurrentQuote(quotes[randomIndex]);
                setFade(true); // Fade in
            }, 500); // Wait for fade out
        }, 15000); // 15 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute top-28 left-8 w-64 z-0 pointer-events-auto select-none group">
            <div className="relative bg-yellow-100/40 backdrop-blur-md border border-white/20 p-6 rounded-lg shadow-lg rotate-[-2deg] transition-transform duration-300 hover:rotate-0 hover:scale-105">
                {/* Pin / Tape effect */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-500 shadow-sm border border-black/10 z-10"></div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black/20 mt-1 ml-0.5"></div>

                <div className={`transition-opacity duration-500 font-handwriting text-gray-800 text-sm font-medium leading-relaxed italic text-center ${fade ? 'opacity-100' : 'opacity-0'}`}>
                    "{currentQuote}"
                </div>

                <div className="mt-2 text-[10px] text-gray-500 text-right opacity-60">
                    - Daily Inspiration
                </div>
            </div>
        </div>
    );
};

export default QuoteWidget;
