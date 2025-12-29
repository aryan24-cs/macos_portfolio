import React from 'react';

const About = () => {
    return (
        <div className="flex h-full bg-white font-sans overflow-hidden">
            <div className="w-full max-w-4xl mx-auto p-10 flex gap-10 items-start">
                <div className="w-1/3 shrink-0">
                    <div className="aspect-square rounded-2xl bg-gray-200 overflow-hidden shadow-inner mb-6">
                        <img src="/images/adrian.jpg" alt="Profile" className="w-full h-full object-cover"
                            onError={(e) => e.target.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">Aryan</h2>
                    <p className="text-gray-500 font-medium">Full Stack Developer</p>

                    <div className="mt-6 space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></span>
                            Available for work
                        </div>
                    </div>
                </div>

                <div className="flex-1 space-y-6">
                    <h1 className="text-4xl font-bold text-gray-900">Hello, I'm Aryan.</h1>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        I am a passionate developer skilled in <span className="font-semibold text-gray-800">MERN stack</span>, <span className="font-semibold text-gray-800">Python</span>, <span className="font-semibold text-gray-800">Java</span>, and <span className="font-semibold text-gray-800">C</span>.
                        I build web applications that are scalable, performant, and user-friendly.
                    </p>

                    <p className="text-lg text-gray-600 leading-relaxed">
                        Beyond coding, I have expertise in <span className="font-semibold text-gray-800">Digital Marketing</span> and <span className="font-semibold text-gray-800">SEO Ads</span>, allowing me to not only build products but also help them reach their target audience effectively.
                    </p>

                    <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-4">Quick Stats</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">5+</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wide">Projects</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">4+</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wide">Languages</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-bold text-blue-600">∞</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wide">Passion</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
