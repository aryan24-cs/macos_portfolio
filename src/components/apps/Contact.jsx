import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:aryan.nda.2163@gmail.com?subject=Contact from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.email}`;
        window.location.href = mailtoLink;
    };

    return (
        <div className="flex h-full bg-[#f5f5f7]">
            {/* Left Info Panel */}
            <div className="w-1/3 bg-gray-200 border-r border-gray-300 p-6 flex flex-col items-center pt-10">
                <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                    AM
                </div>
                <h2 className="text-xl font-bold text-gray-800">Aryan</h2>
                <p className="text-gray-500 text-sm mb-6">Developer</p>

                <div className="w-full space-y-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                        <p className="text-xs text-gray-400 uppercase font-bold mb-1">Mobile</p>
                        <p className="text-blue-600 font-medium">8510882886</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                        <p className="text-xs text-gray-400 uppercase font-bold mb-1">Home</p>
                        <p className="text-blue-600 font-medium">aryan.nda.2163@gmail.com</p>
                    </div>
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="flex-1 bg-white p-8 relative">
                <div className="absolute top-0 left-0 w-full h-12 bg-gray-100 border-b border-gray-200 flex items-center px-4">
                    <span className="font-bold text-gray-600">New Message</span>
                </div>

                <form onSubmit={handleSubmit} className="mt-12 space-y-4 max-w-lg mx-auto">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">To:</label>
                        <div className="w-full p-2 bg-gray-100 rounded text-gray-800">aryan.nda.2163@gmail.com</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                                autoFocus
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <textarea
                            rows="6"
                            placeholder="Message"
                            className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
                            value={formData.message}
                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="flex justify-end">
                        <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-full transition-colors flex items-center gap-2">
                            <span>Send</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;
