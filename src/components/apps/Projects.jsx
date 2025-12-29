import React, { useState } from 'react';
import { locations } from '#constants';

const Projects = () => {
    const projects = locations.work.children;
    const [selectedProject, setSelectedProject] = useState(null);

    const renderDetailView = (project) => {
        const githubLink = project.children.find(c => c.name.toLowerCase().includes('github'))?.href || '#';
        const previewLink = project.children.find(c => c.name.toLowerCase().includes('preview') || c.fileType === 'url')?.href || '#';
        const detailsObj = project.children.find(c => c.fileType === 'txt');
        const description = detailsObj?.description || ["No description available."];
        const imageObj = project.children.find(c => c.fileType === 'img');
        const imageUrl = imageObj?.imageUrl || "/images/folder.png"; // Fallback

        return (
            <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
                {/* Header / Breadcrumb */}
                <div className="flex items-center gap-2 p-4 border-b border-gray-100 bg-gray-50/50">
                    <button
                        onClick={() => setSelectedProject(null)}
                        className="p-1 rounded hover:bg-gray-200 text-gray-500 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <span className="text-sm text-gray-400">Projects</span>
                    <span className="text-sm text-gray-300">/</span>
                    <span className="text-sm font-semibold text-gray-700">{project.name}</span>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-4xl mx-auto">
                        {/* Hero Image */}
                        <div className="w-full aspect-video bg-gray-100 rounded-2xl overflow-hidden mb-8 shadow-sm border border-gray-100">
                            <img
                                src={imageUrl}
                                alt={project.name}
                                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                                onError={(e) => e.target.src = "/images/mac-wallpaper.jpg"} // Fallback to something nice
                            />
                        </div>

                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-2/3 space-y-6">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
                                    <div className="flex gap-2">
                                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">Web Development</span>
                                        <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">Live Project</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-lg font-bold text-gray-800">About the Project</h3>
                                    <div className="prose text-gray-600 text-sm leading-relaxed">
                                        {Array.isArray(description) ? (
                                            <ul className="list-disc pl-5 space-y-2">
                                                {description.map((line, i) => (
                                                    <li key={i}>{line}</li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p>{description}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="md:w-1/3 space-y-6">
                                <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                                    <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Actions</h3>
                                    <div className="space-y-3">
                                        <a
                                            href={previewLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                            Live Preview
                                        </a>
                                        <a
                                            href={githubLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors shadow-sm"
                                        >
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
                                            View Source
                                        </a>
                                    </div>
                                </div>

                                <div className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                                    <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Tech Stack</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {["React", "Tailwind", "GSAP", "Vite"].map(tech => (
                                            <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium border border-gray-200">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex h-full bg-gray-50 text-gray-800 font-sans">
            {selectedProject ? (
                // Full width Detail View
                <div className="flex-1 overflow-hidden relative">
                    {renderDetailView(selectedProject)}
                </div>
            ) : (
                <>
                    {/* Sidebar */}
                    <div className="w-48 flex-none bg-gray-100/90 border-r border-gray-200/50 backdrop-blur-xl p-4 flex flex-col gap-4 text-xs font-medium text-gray-500">
                        <div>
                            <p className="mb-2 px-2 text-gray-400">Favorites</p>
                            <div className="px-2 py-1 rounded hover:bg-black/5 cursor-pointer flex items-center gap-2">
                                <span className="text-blue-500">🏠</span> AirDrop
                            </div>
                            <div className="px-2 py-1 rounded hover:bg-black/5 cursor-pointer flex items-center gap-2 bg-gray-200/50 text-black">
                                <span className="text-blue-500">📂</span> Projects
                            </div>
                            <div className="px-2 py-1 rounded hover:bg-black/5 cursor-pointer flex items-center gap-2">
                                <span className="text-blue-500">🕒</span> Recents
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold">Projects</h2>
                            <div className="flex gap-2">
                                <div className="p-1 rounded bg-gray-200"><div className="w-4 h-4 bg-gray-400 rounded-sm"></div></div>
                                <div className="p-1 rounded hover:bg-gray-200"><div className="w-4 h-4 border border-gray-400 rounded-sm"></div></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {projects.map((project) => {
                                const details = project.children.find(c => c.fileType === 'txt')?.description || ["Cool Project"];
                                return (
                                    <div
                                        key={project.id}
                                        className="group bg-white rounded-xl shadow-sm border border-gray-100 p-4 transition-all hover:shadow-md hover:scale-[1.01] cursor-pointer"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        <div className="aspect-video bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                                            <img src="/images/folder.png" alt="project" className="w-16 opacity-50 group-hover:opacity-100 transition-opacity" />
                                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <button className="text-xs bg-white px-3 py-1 rounded shadow-sm font-medium hover:bg-gray-50">Open Details</button>
                                            </div>
                                        </div>

                                        <h3 className="font-bold text-gray-800 mb-1">{project.name}</h3>
                                        <p className="text-xs text-gray-500 mb-4 h-10 overflow-hidden line-clamp-2">
                                            {Array.isArray(details) ? details[0] : details}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Projects;
