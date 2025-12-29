import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';

const ClockWidget = () => {
    const [time, setTime] = useState(dayjs());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(dayjs());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const secondsDegree = time.second() * 6;
    const minutesDegree = time.minute() * 6 + time.second() * 0.1;
    const hoursDegree = (time.hour() % 12) * 30 + time.minute() * 0.5;

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center gap-8 select-none pointer-events-none transition-opacity duration-500">
            {/* Analog Clock */}
            <div className="w-64 h-64 rounded-full bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl relative">
                {/* Clock Face Markers */}
                <div className="absolute inset-4 rounded-full border-2 border-white/5"></div>

                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-full h-full top-0 left-0"
                        style={{ transform: `rotate(${i * 30}deg)` }}
                    >
                        <div className="mx-auto h-3 w-1 bg-white/50 mt-1"></div>
                    </div>
                ))}

                {/* Hands Container - Centered */}
                <div className="absolute inset-0">
                    {/* Hour Hand */}
                    <div
                        className="absolute w-1.5 bg-white rounded-full origin-bottom z-30 shadow-lg"
                        style={{
                            height: '26%',
                            bottom: '50%',
                            left: '50%',
                            transform: `translateX(-50%) rotate(${hoursDegree}deg)`
                        }}
                    ></div>

                    {/* Minute Hand */}
                    <div
                        className="absolute w-1 bg-gray-300 rounded-full origin-bottom z-40 shadow-lg"
                        style={{
                            height: '40%',
                            bottom: '50%',
                            left: '50%',
                            transform: `translateX(-50%) rotate(${minutesDegree}deg)`
                        }}
                    ></div>

                    {/* Second Hand */}
                    <div
                        className="absolute w-0.5 bg-orange-500 rounded-full origin-bottom z-50 shadow-sm"
                        style={{
                            height: '45%',
                            bottom: '50%',
                            left: '50%',
                            transform: `translateX(-50%) rotate(${secondsDegree}deg)`
                        }}
                    >
                        {/* Optional Tail for Second Hand - positioned absolutely relative to the hand which is rotated */}
                        <div className="absolute top-full left-0 w-full h-4 bg-orange-500"></div>
                    </div>

                    {/* Center Pivot Cap */}
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-gray-900 border-2 border-orange-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-[60] shadow-md"></div>
                </div>
            </div>

            {/* Digital Clock with futuristic font */}
            <div className="text-center group pointer-events-auto cursor-default">
                <h1 className="text-8xl font-thin text-white tracking-tighter drop-shadow-2xl font-mono mix-blend-overlay group-hover:scale-110 transition-transform duration-500">
                    {time.format('h:mm A')}
                </h1>
                <p className="text-lg text-gray-400 font-medium mt-2 uppercase tracking-[0.2em]">
                    {time.format('dddd, MMMM D')}
                </p>
            </div>
        </div>
    );
};

export default ClockWidget;
