import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

const Window = ({ id, name, onClose, onMinimize, children, zIndex, onFocus }) => {
    const windowRef = useRef(null);
    const [isMaximized, setIsMaximized] = useState(false);
    const draggableInstance = useRef(null);

    // Restore position if maximizing/unmaximizing
    const lastPosition = useRef({ x: 0, y: 0, width: 800, height: 550 });

    useEffect(() => {
        // Initial random position if opening first time
        if (!windowRef.current.style.transform && !windowRef.current.dataset.positioned) {
            const xPos = (window.innerWidth / 2 - 400) + (Math.random() * 60 - 30);
            const yPos = (window.innerHeight / 2 - 300) + (Math.random() * 60 - 30);

            gsap.set(windowRef.current, {
                x: xPos,
                y: yPos,
                opacity: 0,
                scale: 0.95
            });

            gsap.to(windowRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
            });

            windowRef.current.dataset.positioned = "true";
        }

        draggableInstance.current = Draggable.create(windowRef.current, {
            trigger: `#window-header-${id}`,
            type: "x,y",
            edgeResistance: 0.65,
            bounds: "main",
            inertia: true,
            onPress: onFocus,
            allowContextMenu: true,
            dragClickables: true,
            zIndexBoost: false,
            disabled: isMaximized // Disable dragging when maximized
        })[0];

        return () => {
            if (draggableInstance.current) draggableInstance.current.kill();
        }
    }, [isMaximized, onFocus, id]); // Re-run to update disabled state

    const handleMaximize = () => {
        if (isMaximized) {
            // Restore
            gsap.to(windowRef.current, {
                width: lastPosition.current.width,
                height: lastPosition.current.height,
                x: lastPosition.current.x,
                y: lastPosition.current.y,
                duration: 0.3,
                ease: "power2.inOut"
            });
            setIsMaximized(false);
        } else {
            // Save current state
            lastPosition.current.x = gsap.getProperty(windowRef.current, "x");
            lastPosition.current.y = gsap.getProperty(windowRef.current, "y");

            // Maximize
            gsap.to(windowRef.current, {
                width: "100%",
                height: "calc(100% - 32px)", // Subtract navbar height roughly
                x: 0,
                y: 32,
                duration: 0.3,
                ease: "power2.inOut"
            });
            setIsMaximized(true);
        }
        onFocus();
    };

    return (
        <div
            ref={windowRef}
            className="absolute w-[800px] h-[550px] bg-[#f5f5f5] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col border border-white/20 ring-1 ring-black/5"
            style={{ zIndex }}
            onClick={onFocus}
        >
            {/* Title Bar - Draggable Handle */}
            <div
                id={`window-header-${id}`}
                onDoubleClick={handleMaximize}
                className="h-10 bg-[#e3e3e3] border-b border-[#d1d1d1] flex items-center px-4 justify-between select-none shrink-0 cursor-default"
            >
                <div id="window-controls" className="flex gap-2 group z-50">
                    <div
                        onClick={(e) => { e.stopPropagation(); onClose(); }}
                        className="close w-3 h-3 rounded-full bg-[#FF5F57] flex items-center justify-center cursor-pointer border border-black/10 active:scale-90 transition-transform"
                    >
                        <span className="hidden group-hover:block text-[8px] font-bold text-red-900 pt-[1px] pl-[0.5px]">x</span>
                    </div>
                    <div
                        onClick={(e) => { e.stopPropagation(); onMinimize(); }}
                        className="minimize w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10 cursor-pointer active:scale-90 transition-transform flex items-center justify-center"
                    >
                        <span className="hidden group-hover:block text-[8px] font-bold text-yellow-900 -mt-1">-</span>
                    </div>
                    <div
                        onClick={(e) => { e.stopPropagation(); handleMaximize(); }}
                        className="maximize w-3 h-3 rounded-full bg-[#28C840] border border-black/10 cursor-pointer active:scale-90 transition-transform flex items-center justify-center"
                    >
                        <span className="hidden group-hover:block text-[6px] font-bold text-green-900 rotate-45 transform origin-center px-[1px]">
                            {isMaximized ? '↙' : '↗'}
                        </span>
                    </div>
                </div>

                <div className="font-bold text-gray-600 text-sm flex-1 text-center -ml-16 shadow-sm">{name}</div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto bg-white relative cursor-default">
                {children}
            </div>
        </div>
    );
};

export default Window;
