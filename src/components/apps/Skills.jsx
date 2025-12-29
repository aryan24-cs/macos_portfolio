import React from 'react';
import { allSkills } from '#constants';

const Skills = () => {
    return (
        <div className="flex h-full font-sans bg-white">
            {/* Sidebar */}
            <div className="w-1/4 bg-gray-50 border-r border-gray-200 p-2 pt-4 hidden md:block">
                <div className="mb-4 px-2 font-bold text-gray-500 text-sm">iCloud</div>
                <div className="bg-yellow-400/20 text-yellow-700 font-semibold p-2 rounded cursor-pointer mb-1">Notes</div>
                <div className="text-gray-600 p-2 hover:bg-gray-200 rounded cursor-pointer">Recently Deleted</div>
            </div>

            {/* Note List (Middle) - Optional, mimicking split view */}
            <div className="w-1/4 bg-white border-r border-gray-200 hidden lg:block">
                <div className="p-4 border-b border-gray-100">
                    <h3 className="font-bold">My Skills</h3>
                    <p className="text-xs text-gray-400">Time: Now</p>
                    <p className="text-xs text-gray-500 mt-1 truncate">React, Node.js, Express...</p>
                </div>
            </div>

            {/* Note Content */}
            <div className="flex-1 bg-white p-8 overflow-y-auto bg-[linear-gradient(to_bottom,#fef9c3_0%,#fef9c3_100%)] h-[600px]">
                <div className="max-w-2xl mx-auto">
                    <p className="text-gray-400 text-xs text-center mb-6">December 29, 2025 at 11:30 PM</p>

                    <h1 className="text-3xl font-bold text-gray-800 mb-6">My Technical Skills</h1>

                    <div className="prose prose-lg text-gray-700">
                        <ul className="list-disc pl-5 space-y-2">
                            {allSkills.map(skill => (
                                <li key={skill} className="text-lg font-medium">
                                    {skill}
                                </li>
                            ))}
                        </ul>

                        <p className="mt-8 text-gray-600 italic">
                            Constantly learning and expanding my knowledge base...
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skills;
