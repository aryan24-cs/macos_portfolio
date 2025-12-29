import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { allSkills } from '#constants';

const Wallpaper = () => {
    const sceneRef = useRef(null);
    const solarSystemRef = useRef(null);

    useEffect(() => {
        // Parallax effect
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 20;
            const y = (clientY / window.innerHeight - 0.5) * 20;

            gsap.to(solarSystemRef.current, {
                rotationY: x,
                rotationX: -y,
                duration: 1,
                ease: 'power2.out',
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        // Orbits animation
        const planets = document.querySelectorAll('.planet-orbit');
        planets.forEach((planet, index) => {
            const speed = 10 + index * 5; // Different speeds
            gsap.to(planet, {
                rotation: 360,
                duration: speed,
                repeat: -1,
                ease: "none"
            });

            // Counter-rotate the skill icon so it stays upright
            const icon = planet.querySelector('.skill-icon');
            if (icon) {
                gsap.to(icon, {
                    rotation: -360,
                    duration: speed,
                    repeat: -1,
                    ease: "none"
                });
            }
        });

    }, []);

    return (
        <div className="absolute inset-0 -z-50 overflow-hidden bg-gray-900 bg-[url('/images/wallpaper.png')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}

            <div
                ref={sceneRef}
                className="relative w-full h-full flex items-center justify-center perspective-[1000px]"
            >
                <div
                    ref={solarSystemRef}
                    className="relative w-[600px] h-[600px] flex items-center justify-center transform-style-3d"
                >
                    {/* Sun */}
                    <div className="absolute w-32 h-32 rounded-full bg-yellow-500 shadow-[0_0_60px_#fbbf24] flex items-center justify-center z-10 animate-pulse">
                        <span className="text-white font-bold text-xl tracking-wider drop-shadow-md">SKILLS</span>
                    </div>

                    {/* Planets */}
                    {allSkills.map((skill, index) => {
                        // Calculate orbit radius based on index
                        const radius = 200 + (index * 40);

                        return (
                            <div
                                key={skill}
                                className="planet-orbit absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
                                style={{
                                    width: `${radius * 2}px`,
                                    height: `${radius * 2}px`,
                                }}
                            >
                                <div
                                    className="skill-icon absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20 text-white text-xs font-medium cursor-default hover:bg-white/20 transition-colors"
                                >
                                    {skill}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Wallpaper;
