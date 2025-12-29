import React, { useState, useEffect } from 'react';

const WeatherWidget = ({ className }) => {
    const [weather, setWeather] = useState({
        temp: '--',
        condition: 'Loading...',
        city: 'Locating...',
        icon: '⛅'
    });

    useEffect(() => {
        const fetchWeather = async (lat, lon) => {
            try {
                // Using Open-Meteo for temperature
                const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
                const data = await response.json();

                // Using BigDataCloud for reverse geocoding (free, no key for client-side)
                const geoResponse = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
                const geoData = await geoResponse.json();

                const temp = Math.round(data.current_weather.temperature);
                const code = data.current_weather.weathercode;

                // Map WMO weather codes to icons
                let icon = '☀️';
                let condition = 'Clear';
                if (code >= 1 && code <= 3) { icon = '⛅'; condition = 'Partly Cloudy'; }
                else if (code >= 45 && code <= 48) { icon = '🌫️'; condition = 'Foggy'; }
                else if (code >= 51 && code <= 67) { icon = '🌧️'; condition = 'Rainy'; }
                else if (code >= 71 && code <= 86) { icon = '❄️'; condition = 'Snowy'; }
                else if (code >= 95) { icon = '⛈️'; condition = 'Stormy'; }

                setWeather({
                    temp: `${temp}°`,
                    condition: condition,
                    city: geoData.city || geoData.locality || 'Unknown',
                    icon: icon
                });
            } catch (error) {
                console.error("Weather fetch failed", error);
                setWeather(prev => ({ ...prev, condition: 'Error', city: 'Offline' }));
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    // Fallback to a default location (e.g., Delhi)
                    fetchWeather(28.6139, 77.2090);
                }
            );
        } else {
            fetchWeather(28.6139, 77.2090);
        }
    }, []);

    return (
        <div className={className || "absolute top-28 left-80 z-0 pointer-events-auto select-none group"}>
            <div className="w-40 h-40 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-[2rem] shadow-xl flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:bg-white/20">
                <div className="flex flex-col">
                    <span className="text-white font-bold text-sm truncate">{weather.city}</span>
                    <span className="text-gray-300 text-[10px] font-medium uppercase tracking-wider">{weather.condition}</span>
                </div>

                <div className="text-4xl">{weather.icon}</div>

                <div className="flex items-end justify-between">
                    <span className="text-white text-4xl font-light tracking-tighter">{weather.temp}</span>
                    <div className="flex flex-col items-end">
                        <div className="w-8 h-1.5 bg-gradient-to-r from-blue-400 to-red-400 rounded-full mb-1"></div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Today</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherWidget;
