import React, { useState } from 'react';

const Resume = () => {
    const [showDownloadModal, setShowDownloadModal] = useState(false);

    const handleDownload = (type) => {
        setShowDownloadModal(false);
        // In a real app, this would trigger different download URLs
        const fileName = type === 'pdf' ? 'Aryan_Resume.pdf' : 'Aryan_Profile.png';
        alert(`Downloading ${fileName}... (This is a demo action)`);

        // Simulating download/link logic
        const link = document.createElement('a');
        link.href = type === 'pdf' ? '/resume_placeholder.pdf' : '/images/adrian.jpg';
        link.download = fileName;
        // link.click(); // blocked in some environments without real user interaction or file existence
    };

    return (
        <div className="flex h-full bg-gray-50 flex-col relative">
            {/* Tool bar */}
            <div className="bg-white border-b border-gray-200 p-2 flex items-center justify-between shadow-sm z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="text-gray-500 hover:bg-gray-100 p-1.5 rounded cursor-pointer transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </div>
                    <div className="text-gray-500 hover:bg-gray-100 p-1.5 rounded cursor-pointer transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </div>
                    <span className="font-semibold text-gray-700 text-sm">Resume.pdf</span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowDownloadModal(true)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-medium shadow-sm transition-all flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                        Download
                    </button>
                </div>
            </div>

            {/* Download Modal - Absolute to this app window */}
            {showDownloadModal && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl p-6 w-80 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Download Options</h3>
                        <div className="space-y-3">
                            <button
                                onClick={() => handleDownload('pdf')}
                                className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-all group"
                            >
                                <div className="bg-red-100 p-2 rounded text-red-600 group-hover:bg-red-200">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-gray-800">Resume PDF</p>
                                    <p className="text-xs text-gray-500">Professional Format</p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleDownload('png')}
                                className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-all group"
                            >
                                <div className="bg-purple-100 p-2 rounded text-purple-600 group-hover:bg-purple-200">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-gray-800">Profile Photo</p>
                                    <p className="text-xs text-gray-500">High Resolution PNG</p>
                                </div>
                            </button>
                        </div>
                        <button
                            onClick={() => setShowDownloadModal(false)}
                            className="mt-4 w-full py-2 text-sm text-gray-500 hover:text-gray-800 font-medium"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* PDF Preview Area */}
            <div className="flex-1 bg-gray-500 overflow-y-auto p-8 flex justify-center">
                <div className="bg-white w-[595px] min-h-[842px] shadow-2xl p-10 select-text shrink-0">
                    {/* Visual Representation of Resume */}
                    <div className="border-b-2 border-gray-800 pb-4 mb-6 flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold uppercase text-gray-800 tracking-wider">Aryan</h1>
                            <p className="text-gray-600 mt-2 font-medium">Full Stack Developer | Digital Marketing Expert</p>
                        </div>
                        {/* Photo on Resume */}
                        <div className="w-24 h-24 bg-gray-200 rounded-md overflow-hidden border border-gray-300">
                            <img src="/images/adrian.jpg" alt="Profile" className="w-full h-full object-cover"
                                onError={(e) => e.target.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                            />
                        </div>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            aryan.nda.2163@gmail.com
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                            8510882886
                        </div>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-lg font-bold border-b border-gray-300 mb-3 text-blue-800">SUMMARY</h2>
                        <p className="text-sm text-gray-700 leading-relaxed text-justify">
                            Passionate developer with expertise in MERN stack, Python, Java, and C. Proven track record in building scalable web applications. combined with skills in Digital Marketing and SEO to drive product visibility.
                        </p>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-lg font-bold border-b border-gray-300 mb-3 text-blue-800">SKILLS</h2>
                        <div className="flex flex-wrap gap-2">
                            {["React", "Node.js", "Express", "MongoDB", "Python", "Java", "C", "Digital Marketing", "SEO Ads"].map(s => (
                                <span key={s} className="bg-gray-100 text-gray-800 text-xs font-semibold px-2 py-1 rounded border border-gray-200">{s}</span>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-lg font-bold border-b border-gray-300 mb-3 text-blue-800">EXPERIENCE</h2>
                        <div className="mb-4">
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-gray-800">Freelance Developer</h3>
                                <span className="text-xs text-gray-500 font-medium">2023 - Present</span>
                            </div>
                            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                <li>Built custom web solutions for diverse clients using React and Node.js.</li>
                                <li>Optimized websites for SEO, increasing traffic by 40%.</li>
                                <li>Developed full-stack applications with secure authentication and database integration.</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-lg font-bold border-b border-gray-300 mb-3 text-blue-800">PROJECTS</h2>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-800 text-sm">Skill Shastra</h3>
                                    <span className="text-xs text-gray-500">React, Node.js</span>
                                </div>
                                <p className="text-xs text-gray-600 mt-1 text-justify">Comprehensive educational platform featuring course management, student tracking, and interactive learning modules with real-time progress updates.</p>
                            </div>
                            <div>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-800 text-sm">Portfolio Website</h3>
                                    <span className="text-xs text-gray-500">React, Tailwind, GSAP</span>
                                </div>
                                <p className="text-xs text-gray-600 mt-1">MacOS inspired personal portfolio with interactive draggable windows, dock system, and animated solar system background.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;
