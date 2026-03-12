import React, { useState } from 'react';
import { ChevronLeft, Plus, Share, Trash2, Save, FileCode, Folder, MoreVertical } from 'lucide-react';

interface Note {
    id: number;
    title: string;
    content: string;
    date: string;
    language: 'text' | 'javascript' | 'css' | 'html';
}

const NotesApp = () => {
    const [notes, setNotes] = useState<Note[]>([
        { 
            id: 1, 
            title: 'Project Ideas', 
            content: '// TODO:\n- Build a React OS\n- Add a code editor\n- Fix the drag bar', 
            date: 'Today',
            language: 'javascript'
        },
        { 
            id: 2, 
            title: 'Styles', 
            content: 'body {\n  background: #000;\n  color: #fff;\n}', 
            date: 'Yesterday',
            language: 'css'
        }
    ]);
    const [activeNoteId, setActiveNoteId] = useState<number | null>(null);
    
    const activeNote = notes.find(n => n.id === activeNoteId);

    const handleSave = (id: number, newContent: string, newTitle: string) => {
        setNotes(prev => prev.map(n => n.id === id ? { ...n, content: newContent, title: newTitle } : n));
    };

    const createNewNote = () => {
        const newNote: Note = {
            id: Date.now(),
            title: 'New Project',
            content: '',
            date: 'Just now',
            language: 'javascript'
        };
        setNotes([newNote, ...notes]);
        setActiveNoteId(newNote.id);
    };

    const deleteNote = (id: number) => {
        setNotes(prev => prev.filter(n => n.id !== id));
        if (activeNoteId === id) setActiveNoteId(null);
    };

    return (
        <div className="h-full w-full bg-[#1c1c1e] text-white flex flex-col overflow-hidden">
            {/* Header */}
            <div className="h-12 flex items-center justify-between px-4 bg-[#2c2c2e] border-b border-white/10 shrink-0">
                {activeNoteId ? (
                    <button 
                        onClick={() => setActiveNoteId(null)}
                        className="flex items-center text-yellow-500 text-sm font-medium active:opacity-70"
                    >
                        <ChevronLeft size={20} />
                        Projects
                    </button>
                ) : (
                    <span className="text-lg font-bold">My Projects</span>
                )}
                
                <div className="flex gap-4">
                    {activeNoteId ? (
                        <button onClick={() => deleteNote(activeNoteId)} className="text-red-400 active:opacity-70">
                            <Trash2 size={18} />
                        </button>
                    ) : (
                        <button onClick={createNewNote} className="text-yellow-500 active:opacity-70">
                            <Plus size={24} />
                        </button>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden">
                {activeNoteId && activeNote ? (
                    <div className="h-full flex flex-col animate-in slide-in-from-right duration-300">
                        <input 
                            value={activeNote.title}
                            onChange={(e) => handleSave(activeNote.id, activeNote.content, e.target.value)}
                            className="bg-transparent text-xl font-bold px-4 py-3 outline-none border-b border-white/5"
                            placeholder="Project Name"
                        />
                        <div className="flex-1 relative">
                            <textarea 
                                value={activeNote.content}
                                onChange={(e) => handleSave(activeNote.id, e.target.value, activeNote.title)}
                                className="w-full h-full bg-[#1c1c1e] p-4 outline-none resize-none font-mono text-sm leading-relaxed text-gray-300"
                                placeholder="// Start coding..."
                                spellCheck={false}
                            />
                        </div>
                        <div className="h-10 bg-[#2c2c2e] flex items-center px-4 justify-between text-xs text-gray-500 border-t border-white/10">
                            <span>{activeNote.language.toUpperCase()}</span>
                            <span>{activeNote.content.length} chars</span>
                        </div>
                    </div>
                ) : (
                    <div className="h-full overflow-y-auto p-4 space-y-3">
                        {notes.map(note => (
                            <div 
                                key={note.id}
                                onClick={() => setActiveNoteId(note.id)}
                                className="bg-[#2c2c2e] p-4 rounded-xl active:bg-[#3a3a3c] transition-colors cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-white group-hover:text-yellow-500 transition-colors">{note.title}</h3>
                                    <span className="text-xs text-gray-500">{note.date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                                    <FileCode size={12} />
                                    <span>{note.language}</span>
                                </div>
                                <p className="text-sm text-gray-400 line-clamp-2 font-mono opacity-80">
                                    {note.content || '// No content'}
                                </p>
                            </div>
                        ))}
                        
                        {notes.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4 mt-20">
                                <Folder size={48} strokeWidth={1} />
                                <p>No projects yet</p>
                                <button onClick={createNewNote} className="text-yellow-500 text-sm">Create New</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotesApp;
