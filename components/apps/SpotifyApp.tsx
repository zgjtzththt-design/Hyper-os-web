
import React, { useState } from 'react';
import { Home, Search, Library, Play, Pause, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { Song } from '../../types';
import { MUSIC_TRACKS } from '../../constants';

interface SpotifyAppProps {
    currentSong: Song | null;
    isPlaying: boolean;
    onPlay: (song: Song) => void;
    onTogglePlay: () => void;
}

const SpotifyApp: React.FC<SpotifyAppProps> = ({ currentSong, isPlaying, onPlay, onTogglePlay }) => {
    const [activeTab, setActiveTab] = useState('home');

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    return (
        <div className="h-full bg-[#121212] text-white flex flex-col font-sans" dir="ltr">
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
                
                {/* Header Gradient Background */}
                <div className="bg-gradient-to-b from-emerald-800 to-[#121212] p-6 pb-8">
                    
                    {/* Top Bar */}
                    <div className="flex justify-between items-center mb-6 pt-4">
                        <h1 className="text-2xl font-bold tracking-tight">{greeting()}</h1>
                        <div className="flex gap-4">
                            <Clock size={20} className="text-white opacity-70" />
                            <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-[10px] text-black">
                                M
                            </div>
                        </div>
                    </div>

                    {/* Recent Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-8">
                        {MUSIC_TRACKS.slice(0, 6).map((song) => (
                            <div 
                                key={song.id} 
                                onClick={() => onPlay(song)}
                                className="bg-white/10 hover:bg-white/20 transition-colors rounded-md flex items-center gap-2 overflow-hidden cursor-pointer group pr-2"
                            >
                                <img src={song.cover} className="w-12 h-12 shadow-sm object-cover" />
                                <span className="text-[11px] font-bold flex-1 truncate leading-tight pr-1">{song.title}</span>
                                {currentSong?.id === song.id && isPlaying ? (
                                     <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-glow"></div>
                                ) : (
                                    <div className="hidden group-hover:block bg-green-500 rounded-full p-1 shadow-lg">
                                        <Play size={10} fill="black" className="text-black ml-0.5" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content Sections */}
                <div className="px-4 -mt-4">
                    
                    {/* Made For You */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold mb-4">Made For You</h2>
                        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
                            {MUSIC_TRACKS.map((song) => (
                                <div 
                                    key={`mix-${song.id}`} 
                                    className="min-w-[140px] flex flex-col gap-2 cursor-pointer group"
                                    onClick={() => onPlay(song)}
                                >
                                    <div className="w-[140px] h-[140px] bg-gray-800 relative mb-1">
                                         <img src={song.cover} className="w-full h-full object-cover" />
                                         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                             <div className="absolute bottom-2 right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform">
                                                <Play size={20} fill="black" className="text-black ml-1" />
                                             </div>
                                         </div>
                                         {/* Spotify Logo Overlay Simulation */}
                                         <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-[#1db954]"></div>
                                    </div>
                                    <p className="text-gray-400 text-xs line-clamp-2">
                                        Mix based on <span className="text-white font-semibold">{song.artist}</span> and more.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recently Played */}
                    <div className="mb-8">
                        <h2 className="text-lg font-bold mb-4">Recently Played</h2>
                        <div className="flex gap-4 overflow-x-auto no-scrollbar">
                             {/* Mock data for visuals */}
                             {[1, 2, 3].map((i) => (
                                 <div key={i} className="min-w-[100px] flex flex-col gap-2">
                                     <div className="w-[100px] h-[100px] bg-gray-800 rounded-md overflow-hidden">
                                        <img src={`https://picsum.photos/200/200?random=${i+10}`} className="w-full h-full object-cover" />
                                     </div>
                                     <span className="font-bold text-xs truncate">Daily Mix {i}</span>
                                 </div>
                             ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Mini Player (If song selected) */}
            {currentSong && (
                <div className="absolute bottom-[60px] left-2 right-2 bg-[#3e3e3e] rounded-lg p-2 flex items-center gap-3 shadow-xl backdrop-blur-md z-20 border-b-2 border-green-500">
                    <img src={currentSong.cover} className="w-10 h-10 rounded-md object-cover bg-black" />
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-white truncate">{currentSong.title}</h4>
                        <p className="text-xs text-gray-400 truncate">{currentSong.artist}</p>
                    </div>
                    <div className="flex items-center gap-3 pr-2">
                         <Heart size={20} className="text-green-500" fill="#22c55e" />
                         <button onClick={(e) => { e.stopPropagation(); onTogglePlay(); }}>
                             {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
                         </button>
                    </div>
                </div>
            )}

            {/* Bottom Tab Bar */}
            <div className="h-[60px] bg-gradient-to-t from-black to-black/95 flex justify-around items-center text-xs text-gray-400 z-30">
                <button 
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-white' : ''}`}
                >
                    <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} fill={activeTab === 'home' ? "currentColor" : "none"} />
                    <span>Home</span>
                </button>
                <button 
                    onClick={() => setActiveTab('search')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'search' ? 'text-white' : ''}`}
                >
                    <Search size={24} strokeWidth={2} />
                    <span>Search</span>
                </button>
                <button 
                    onClick={() => setActiveTab('library')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'library' ? 'text-white' : ''}`}
                >
                    <Library size={24} strokeWidth={2} />
                    <span>Library</span>
                </button>
            </div>
        </div>
    );
};

export default SpotifyApp;
