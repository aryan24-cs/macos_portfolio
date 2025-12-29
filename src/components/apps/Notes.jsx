import React, { useState, useEffect } from 'react';

const Notes = () => {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem('macos_portfolio_notes');
        return savedNotes ? JSON.parse(savedNotes) : [{ id: 1, title: 'Welcome to Notes', content: 'You can write anything here and it will be saved automatically!', date: new Date().toLocaleDateString() }];
    });

    const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id || null);

    useEffect(() => {
        localStorage.setItem('macos_portfolio_notes', JSON.stringify(notes));
    }, [notes]);

    const activeNote = notes.find(note => note.id === activeNoteId);

    const addNote = () => {
        const newNote = {
            id: Date.now(),
            title: 'New Note',
            content: '',
            date: new Date().toLocaleDateString()
        };
        setNotes([newNote, ...notes]);
        setActiveNoteId(newNote.id);
    };

    const deleteNote = (id) => {
        const updatedNotes = notes.filter(note => note.id !== id);
        setNotes(updatedNotes);
        if (activeNoteId === id) {
            setActiveNoteId(updatedNotes[0]?.id || null);
        }
    };

    const updateNote = (field, value) => {
        setNotes(notes.map(note => {
            if (note.id === activeNoteId) {
                return { ...note, [field]: value, date: new Date().toLocaleDateString() };
            }
            return note;
        }));
    };

    return (
        <div className="flex h-full bg-[#fdfdfd] text-gray-800 font-sans overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 border-r border-gray-200 bg-[#f6f6f6] flex flex-col">
                <div className="p-4 flex justify-between items-center border-b border-gray-200">
                    <span className="font-bold text-lg">Notes</span>
                    <button
                        onClick={addNote}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {notes.map(note => (
                        <div
                            key={note.id}
                            onClick={() => setActiveNoteId(note.id)}
                            className={`p-4 cursor-pointer border-b border-gray-100 transition-colors ${activeNoteId === note.id ? 'bg-[#ffda6a]/40' : 'hover:bg-gray-200'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="font-bold text-sm truncate pr-2">{note.title || 'Untitled'}</h3>
                                <button
                                    onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                                    className="p-1 text-gray-400 hover:text-red-500 rounded"
                                >
                                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                    </svg>
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 truncate">{note.content || 'No additional text'}</p>
                            <span className="text-[10px] text-gray-400 mt-1 block">{note.date}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col bg-white">
                {activeNote ? (
                    <>
                        <div className="p-4 border-b border-gray-100 flex items-center gap-4">
                            <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">{activeNote.date}</span>
                            <input
                                type="text"
                                value={activeNote.title}
                                onChange={(e) => updateNote('title', e.target.value)}
                                className="flex-1 border-none focus:ring-0 font-bold text-xl placeholder-gray-300"
                                placeholder="Note Title"
                            />
                        </div>
                        <textarea
                            value={activeNote.content}
                            onChange={(e) => updateNote('content', e.target.value)}
                            className="flex-1 p-8 border-none focus:ring-0 text-gray-700 leading-relaxed resize-none text-lg bg-[#fffdf0]/20"
                            placeholder="Start writing..."
                            autoFocus
                        />
                    </>
                ) : (
                    <div className="flex-1 flex flex-col justify-center items-center text-gray-300 gap-4">
                        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                        <p className="text-xl font-medium">Select a note to view or create a new one.</p>
                        <button
                            onClick={addNote}
                            className="bg-[#ffda6a] text-gray-800 px-6 py-2 rounded-full font-bold shadow-sm hover:shadow-md active:scale-95 transition-all"
                        >
                            New Note
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;
