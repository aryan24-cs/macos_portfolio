import React from 'react';

const DesktopIcon = ({ icon, label, onClick, styleRef }) => {
    return (
        <div
            className="flex flex-col items-center gap-2 group cursor-pointer w-24 mb-4"
            onClick={onClick}
        >
            <div className="w-16 h-16 rounded-xl flex items-center justify-center group-active:scale-95 transition-transform">
                <img
                    src={icon}
                    className="w-14 h-14 object-contain drop-shadow-xl"
                    alt={label}
                    onError={(e) => {
                        // Fallback icons if generic paths fail
                        if (label.includes('Disk')) e.target.src = "https://cdn-icons-png.flaticon.com/512/2329/2329865.png";
                        else if (label.includes('Skills') || label.includes('Notes')) e.target.src = "https://cdn-icons-png.flaticon.com/512/3209/3209265.png";
                        else if (label.includes('Contact')) e.target.src = "https://cdn-icons-png.flaticon.com/512/3059/3059502.png";
                        else if (label.includes('Resume')) e.target.src = "https://cdn-icons-png.flaticon.com/512/3135/3135679.png";
                        else e.target.src = "https://cdn-icons-png.flaticon.com/512/3767/3767084.png";
                    }}
                />
            </div>
            <span className="text-white text-xs font-medium drop-shadow-md bg-transparent rounded px-1 group-hover:bg-white/20 text-center leading-tight">
                {label}
            </span>
        </div>
    )
}

export const Macintosh = () => {
    return (
        <div className="absolute top-10 right-4">
            <DesktopIcon icon="/images/harddisk.png" label="Macintosh HD" />
        </div>
    )
}

export const PortfolioFolder = ({ onClick }) => {
    return (
        <div className="absolute top-32 right-4">
            <DesktopIcon icon="/images/folder.png" label="My Projects" onClick={() => onClick('finder')} />
        </div>
    )
}

export const SkillsFolder = ({ onClick }) => {
    return (
        <div className="absolute top-60 right-4">
            <DesktopIcon icon="/images/notes.png" label="Technical Skills" onClick={() => onClick('terminal')} />
        </div>
    )
}

export const ResumeFile = ({ onClick }) => {
    return (
        <div className="absolute top-[350px] right-4">
            <DesktopIcon icon="/images/pdf.png" label="My Resume.pdf" onClick={() => onClick('resume')} />
        </div>
    )
}

export const ContactIcon = ({ onClick }) => {
    return (
        <div className="absolute top-[480px] right-4">
            <DesktopIcon icon="/images/contact_icon.png" label="Contact Me" onClick={() => onClick('contact')} />
        </div>
    )
}
