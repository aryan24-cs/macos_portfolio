import React from 'react';
import { dockApps } from '#constants';

const Dock = ({ onOpenApp }) => {
    return (
        <div id="dock">
            <div className="dock-container">
                {dockApps.map((app) => (
                    <div
                        key={app.id}
                        className="dock-icon group relative flex flex-col items-center justify-end transition-all hover:-translate-y-2 active:scale-95"
                        onClick={() => app.canOpen && onOpenApp(app.id)}
                    >
                        <div className="tooltip absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity">
                            {app.name}
                        </div>
                        <img
                            src={app.icon.startsWith('/') ? app.icon : `/images/${app.icon}`}
                            alt={app.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.src = "https://cdn-icons-png.flaticon.com/512/2666/2666505.png"; // Fallback folder/app icon
                            }}
                        />
                        {/* Reflection or active indicator could go here */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dock;
