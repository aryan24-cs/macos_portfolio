import React, { useState, useEffect } from 'react';
import { dockApps } from '#constants';
import { WeatherWidget } from '#components';
import dayjs from 'dayjs';

const MobileLayout = ({ openApps, onOpenApp, onCloseApp, renderAppContent }) => {
    const [time, setTime] = useState(dayjs());
    const [batteryLevel, setBatteryLevel] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => setTime(dayjs()), 1000);

        // Mock Battery API
        if (navigator.getBattery) {
            navigator.getBattery().then(battery => {
                setBatteryLevel(Math.round(battery.level * 100));
            });
        }

        return () => clearInterval(interval);
    }, []);

    // Active app is the one that is open and not minimized (conceptually only 1 active on mobile usually)
    const activeAppId = Object.keys(openApps).find(id => openApps[id]?.isOpen);

    // iOS Dock Apps (Bottom 4)
    const iosDockApps = dockApps.slice(0, 4); // Just take first 4 for dock
    const homeScreenApps = dockApps.slice(4); // Rest on grid

    return (
        <div className="w-full h-full bg-black relative overflow-hidden font-sans select-none">
            {/* Wallpaper (Darkened for readability) */}
            <div className="absolute inset-0 z-0 bg-cover bg-center scale-105" style={{ backgroundImage: "url('/images/mac-wallpaper.jpg')" }}>
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
            </div>

            {/* iOS Status Bar */}
            <div className="absolute top-0 w-full h-12 z-50 flex items-center justify-between px-6 text-white font-medium text-sm pt-2">
                <div>{time.format('h:mm')}</div>
                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg> {/* Signal Mock */}
                    <span>5G</span>
                    <div className="flex items-center gap-1">
                        <span className="text-xs">{batteryLevel}%</span>
                        <div className="w-6 h-3 border border-white/50 rounded-sm relative p-0.5">
                            <div className="h-full bg-white rounded-[1px]" style={{ width: `${batteryLevel}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Widgets Section (iOS style) */}
            <div className={`absolute top-16 left-0 w-full px-6 flex justify-center transition-all duration-500 ${activeAppId ? 'opacity-0 -translate-y-20' : 'opacity-100 translate-y-0'}`}>
                <WeatherWidget className="relative w-full flex justify-center" />
            </div>

            {/* App Grid (Home Screen) */}
            <div className={`absolute top-64 left-0 w-full px-6 grid grid-cols-4 gap-y-8 gap-x-4 transition-all duration-500 ${activeAppId ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}>
                {/* Render extra apps that aren't in the bottom dock */}
                {homeScreenApps.map(app => (
                    <div key={app.id} className="flex flex-col items-center gap-2" onClick={() => onOpenApp(app.id)}>
                        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg flex items-center justify-center overflow-hidden">
                            <img src={`/images/${app.icon}`} alt={app.name} className="w-10 h-10 object-contain" onError={(e) => e.target.src = "https://cdn-icons-png.flaticon.com/512/3767/3767084.png"} />
                        </div>
                        <span className="text-white text-xs font-medium drop-shadow text-center">{app.name}</span>
                    </div>
                ))}
            </div>

            {/* iOS Dock */}
            <div className={`absolute bottom-4 left-4 right-4 h-24 bg-white/20 backdrop-blur-xl rounded-[35px] flex items-center justify-around px-2 transition-transform duration-500 ${activeAppId ? 'translate-y-32' : 'translate-y-0'}`}>
                {iosDockApps.map(app => (
                    <div key={app.id} className="flex flex-col items-center gap-1 active:scale-90 transition-transform" onClick={() => onOpenApp(app.id)}>
                        <div className="w-14 h-14 rounded-2xl bg-white/90 shadow-lg flex items-center justify-center overflow-hidden">
                            <img src={`/images/${app.icon}`} alt={app.name} className="w-10 h-10 object-contain" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Active App View (Full Screen) */}
            {activeAppId && (
                <div className="absolute inset-0 z-40 bg-white animate-in slide-in-from-bottom duration-300 flex flex-col">
                    {/* Safe Area Top */}
                    <div className="h-12 w-full bg-black/5 shrink-0"></div>

                    <div className="flex-1 overflow-auto relative">
                        {renderAppContent(activeAppId)}
                    </div>

                    {/* Home Indicator */}
                    <div className="h-6 w-full bg-transparent flex items-end justify-center pb-2 shrink-0 absolute bottom-0 z-50 pointer-events-none">
                        <div className="w-32 h-1.5 bg-black/20 rounded-full"></div>
                    </div>

                    {/* Close Button / Home Button Overlay for UX */}
                    <button
                        onClick={() => onCloseApp(activeAppId)}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg active:scale-95 transition-transform z-50 backdrop-blur-md border border-white/10"
                    >
                        Swipe Home
                    </button>
                </div>
            )}
        </div>
    );
};

export default MobileLayout;
