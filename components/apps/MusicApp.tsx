
import React, { useState, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Plus, X, Upload, Image as ImageIcon, ChevronDown, ListMusic, Heart, MoreHorizontal, Volume2, Video } from 'lucide-react';
import { Song } from '../../types';

interface MusicAppProps {
    tracks: Song[];
    currentSong: Song | null;
    isPlaying: boolean;
    onPlay: (song: Song) => void;
    onTogglePlay: () => void;
    onNext: () => void;
    onPrev: () => void;
    onAddTrack: (song: Song) => void;
}

const MusicApp: React.FC<MusicAppProps> = ({ tracks, currentSong, isPlaying, onPlay, onTogglePlay, onNext, onPrev, onAddTrack }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [isFullPlayer, setIsFullPlayer] = useState(false);
    
    // Upload State
    const [tempAudio, setTempAudio] = useState<{ url: string, name: string } | null>(null);
    const [tempCover, setTempCover] = useState<string | null>(null);
    const [isProcessingVideo, setIsProcessingVideo] = useState(false);
    
    const audioInputRef = useRef<HTMLInputElement>(null);
    const videoInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setTempAudio({ url: objectUrl, name: file.name.replace(/\.[^/.]+$/, "") });
        }
    };

    const handleVideoExtract = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setIsProcessingVideo(true);
            const objectUrl = URL.createObjectURL(file);
            
            // Create a video element to capture thumbnail
            const video = document.createElement('video');
            video.src = objectUrl;
            video.currentTime = 1.0; // Seek to 1s
            video.muted = true;
            
            video.onloadeddata = () => {
                // Wait a bit for seek
                setTimeout(() => {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
                    const thumbnail = canvas.toDataURL('image/jpeg');
                    
                    setTempCover(thumbnail);
                    setTempAudio({ url: objectUrl, name: file.name.replace(/\.[^/.]+$/, "") });
                    setIsProcessingVideo(false);
                }, 500);
            };
            
            video.onerror = () => {
                setIsProcessingVideo(false);
                alert("Failed to process video");
            };
        }
    };

    const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setTempCover(objectUrl);
        }
    };

    const confirmUpload = () => {
        if (tempAudio) {
            onAddTrack({
                id: `local-${Date.now()}`,
                title: tempAudio.name,
                artist: 'Local Artist',
                cover: tempCover || 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400', // Default if no cover
                url: tempAudio.url,
                duration: '--:--'
            });
            // Reset
            setTempAudio(null);
            setTempCover(null);
            setIsAdding(false);
        }
    };

    const toggleFullPlayer = () => {
        if (currentSong) setIsFullPlayer(!isFullPlayer);
    };

    return (
        <div className="h-full bg-white flex flex-col relative overflow-hidden font-sans">
            
            {/* Header */}
            <div className="pt-12 px-6 pb-4 flex justify-between items-center bg-white z-10">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Music</h1>
                <button 
                    onClick={() => setIsAdding(!isAdding)}
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors active:scale-95"
                >
                    {isAdding ? <X size={20} className="text-gray-600"/> : <Plus size={22} className="text-red-500"/>}
                </button>
            </div>

            {/* Upload Modal */}
            {isAdding && (
                <div className="mx-4 p-5 bg-gray-50 rounded-3xl border border-gray-100 shadow-lg animate-in slide-in-from-top-5 mb-4 relative z-20">
                    <h3 className="font-bold text-gray-900 mb-4">إضافة موسيقى جديدة</h3>
                    
                    <div className="flex gap-4 mb-4">
                        {/* Cover Upload */}
                        <div 
                            onClick={() => coverInputRef.current?.click()}
                            className="w-24 h-24 bg-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors overflow-hidden border border-gray-300 relative"
                        >
                            {tempCover ? (
                                <img src={tempCover} className="w-full h-full object-cover" />
                            ) : (
                                <>
                                    <ImageIcon size={24} className="text-gray-500 mb-1" />
                                    <span className="text-[10px] text-gray-500 font-bold">صورة</span>
                                </>
                            )}
                            {isProcessingVideo && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}
                        </div>

                        {/* Audio Details */}
                        <div className="flex-1 flex flex-col justify-center gap-2">
                            <button 
                                onClick={() => audioInputRef.current?.click()}
                                className={`w-full py-2.5 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 text-xs font-bold transition-all
                                    ${tempAudio ? 'border-green-500 bg-green-50 text-green-600' : 'border-gray-300 text-gray-500 hover:border-gray-400'}`}
                            >
                                {tempAudio ? <span className="truncate max-w-[120px]">{tempAudio.name}</span> : <> <Upload size={14}/> اختر ملف MP3 </>}
                            </button>

                            {!tempAudio && (
                                <button 
                                    onClick={() => videoInputRef.current?.click()}
                                    className="w-full py-2.5 rounded-xl bg-gray-100 flex items-center justify-center gap-2 text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                                >
                                    <Video size={14} /> استخراج من فيديو
                                </button>
                            )}
                            
                            {tempAudio && (
                                <button 
                                    onClick={confirmUpload}
                                    className="bg-red-500 text-white py-2 rounded-xl text-xs font-bold shadow-md active:scale-95"
                                >
                                    تأكيد الإضافة
                                </button>
                            )}
                        </div>
                    </div>

                    <input type="file" ref={coverInputRef} onChange={handleCoverUpload} accept="image/*" className="hidden" />
                    <input type="file" ref={audioInputRef} onChange={handleAudioUpload} accept="audio/*" className="hidden" />
                    <input type="file" ref={videoInputRef} onChange={handleVideoExtract} accept="video/*" className="hidden" />
                </div>
            )}

            {/* Song List */}
            <div className="flex-1 overflow-y-auto px-4 pb-32 no-scrollbar">
                <h2 className="text-xs font-bold text-gray-400 mb-3 uppercase px-2 tracking-wider">تمت إضافتها مؤخراً</h2>
                {tracks.map(song => (
                    <div 
                        key={song.id}
                        onClick={() => onPlay(song)}
                        className={`flex items-center gap-4 p-2.5 rounded-2xl cursor-pointer transition-all active:scale-[0.98] ${currentSong?.id === song.id ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    >
                        <img src={song.cover} alt={song.title} className="w-14 h-14 rounded-xl object-cover shadow-sm" />
                        <div className="flex-1 min-w-0">
                            <h3 className={`font-bold text-sm truncate ${currentSong?.id === song.id ? 'text-red-500' : 'text-gray-900'}`}>{song.title}</h3>
                            <p className="text-xs text-gray-500 truncate font-medium">{song.artist}</p>
                        </div>
                        {currentSong?.id === song.id && isPlaying && (
                            <div className="flex gap-1 items-end h-4 mr-2">
                                <div className="w-1 bg-red-500 rounded-full animate-[music-bar_0.6s_ease-in-out_infinite]"></div>
                                <div className="w-1 bg-red-500 rounded-full animate-[music-bar_0.8s_ease-in-out_infinite_0.1s]"></div>
                                <div className="w-1 bg-red-500 rounded-full animate-[music-bar_0.5s_ease-in-out_infinite_0.2s]"></div>
                            </div>
                        )}
                        <span className="text-xs text-gray-400 font-medium hidden sm:block">{song.duration}</span>
                    </div>
                ))}
            </div>

            {/* --- Mini Player --- */}
            {currentSong && !isFullPlayer && (
                <div 
                    onClick={() => setIsFullPlayer(true)}
                    className="absolute bottom-[20px] left-4 right-4 bg-white/80 backdrop-blur-xl border border-white/40 rounded-[20px] p-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center gap-3 z-30 cursor-pointer animate-in slide-in-from-bottom-10"
                >
                    <img src={currentSong.cover} className="w-12 h-12 rounded-full object-cover shadow-md animate-[spin_10s_linear_infinite]" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm text-gray-900 truncate">{currentSong.title}</h4>
                        <p className="text-xs text-gray-500 truncate">{currentSong.artist}</p>
                    </div>
                    <div className="flex items-center gap-1 pr-2">
                        <button onClick={(e) => { e.stopPropagation(); onTogglePlay(); }} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                            {isPlaying ? <Pause size={20} className="fill-gray-900 text-gray-900"/> : <Play size={20} className="fill-gray-900 text-gray-900 ml-0.5"/>}
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900">
                            <SkipForward size={22} fill="currentColor" />
                        </button>
                    </div>
                </div>
            )}

            {/* --- Full Screen Player Overlay --- */}
            <div 
                className={`absolute inset-0 bg-white z-50 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isFullPlayer ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                style={{
                    transform: isFullPlayer ? 'translate3d(0, 0, 0)' : 'translate3d(0, 100%, 0)',
                    willChange: 'transform, opacity'
                }}
            >
                {/* Dynamic Background */}
                {currentSong && (
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        <img src={currentSong.cover} className="w-full h-full object-cover opacity-60 blur-[60px] scale-150" />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/60 to-white/95"></div>
                    </div>
                )}

                {/* Full Player Content */}
                <div className="relative z-10 flex flex-col h-full p-8 pt-12">
                    {/* Top Bar */}
                    <div className="flex justify-between items-center mb-8">
                        <button onClick={() => setIsFullPlayer(false)} className="w-10 h-10 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/60">
                            <ChevronDown size={24} className="text-gray-800" />
                        </button>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Now Playing</span>
                        <button className="w-10 h-10 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/60">
                            <ListMusic size={20} className="text-gray-800" />
                        </button>
                    </div>

                    {/* Album Art */}
                    <div className="flex-1 flex items-center justify-center mb-8">
                        <div className="relative w-[280px] aspect-square rounded-[30px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] overflow-hidden border border-white/20">
                            <img src={currentSong?.cover} className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Info & Controls */}
                    <div className="flex flex-col gap-6 mb-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 leading-tight line-clamp-1">{currentSong?.title}</h2>
                                <p className="text-lg text-gray-600 font-medium mt-1">{currentSong?.artist}</p>
                            </div>
                            <button className="w-12 h-12 flex items-center justify-center rounded-full active:bg-gray-100/50 transition-colors">
                                <Heart size={28} className="text-gray-400 hover:text-red-500 transition-colors" />
                            </button>
                        </div>

                        {/* Progress Bar (Visual) */}
                        <div className="w-full h-1.5 bg-gray-300/50 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 bg-gray-900 rounded-full relative">
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-gray-900 rounded-full shadow-md scale-0 group-hover:scale-100 transition-transform"></div>
                            </div>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-gray-500 font-mono">
                            <span>1:12</span>
                            <span>{currentSong?.duration || '-:-'}</span>
                        </div>

                        {/* Main Controls */}
                        <div className="flex justify-between items-center px-2">
                            <button onClick={onPrev} className="text-gray-800 hover:text-gray-600 active:scale-90 transition-transform"><SkipBack size={36} fill="currentColor" /></button>
                            <button 
                                onClick={onTogglePlay} 
                                className="w-20 h-20 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-transform hover:bg-black"
                            >
                                {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
                            </button>
                            <button onClick={onNext} className="text-gray-800 hover:text-gray-600 active:scale-90 transition-transform"><SkipForward size={36} fill="currentColor" /></button>
                        </div>

                        {/* Bottom Actions */}
                        <div className="flex justify-between items-center mt-4 px-4 text-gray-500">
                            <Volume2 size={20} />
                            <MoreHorizontal size={20} />
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes music-bar {
                    0%, 100% { height: 40%; }
                    50% { height: 100%; }
                }
            `}</style>
        </div>
    );
};

export default MusicApp;
