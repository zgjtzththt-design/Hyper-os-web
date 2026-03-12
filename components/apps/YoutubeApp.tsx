
import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Cast, MoreVertical, Home, Compass, PlusCircle, PlaySquare, User, ThumbsUp, MessageSquare, Share2, Download, ChevronDown, X, Play, Pause, SkipForward } from 'lucide-react';

// Mock Data
const VIDEOS = [
    {
        id: '1',
        title: "Building an iOS Clone in React",
        channel: "TechMaster",
        views: "1.2M views",
        time: "2 days ago",
        thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop",
        avatar: "https://ui-avatars.com/api/?name=TM&background=random",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1&enablejsapi=1"
    },
    {
        id: '2',
        title: "Lofi Hip Hop Radio - Beats to Relax/Study to",
        channel: "Lofi Girl",
        views: "55k watching",
        time: "LIVE",
        thumbnail: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=600&auto=format&fit=crop",
        avatar: "https://ui-avatars.com/api/?name=LG&background=random",
        url: "https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1&rel=0&modestbranding=1&enablejsapi=1"
    },
    {
        id: '3',
        title: "Top 10 Places to Visit in 2025",
        channel: "Travel Guide",
        views: "890K views",
        time: "1 week ago",
        thumbnail: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop",
        avatar: "https://ui-avatars.com/api/?name=TG&background=random",
        url: "https://www.youtube.com/embed/tQ0yjYUFKAE?autoplay=1&rel=0&modestbranding=1&enablejsapi=1"
    },
    {
        id: '4',
        title: "Satisfying Kinetic Sand ASMR",
        channel: "Relaxing Sounds",
        views: "5M views",
        time: "3 months ago",
        thumbnail: "https://images.unsplash.com/photo-1517263904808-5dc8b43b1c3f?q=80&w=600&auto=format&fit=crop",
        avatar: "https://ui-avatars.com/api/?name=RS&background=random",
        url: "https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1&rel=0&modestbranding=1&enablejsapi=1"
    }
];

const CATEGORIES = ["All", "Gaming", "Music", "Live", "Mixes", "React", "Programming", "Travel"];

const YoutubeApp: React.FC = () => {
    const [selectedVideo, setSelectedVideo] = useState<typeof VIDEOS[0] | null>(null);
    const [activeTab, setActiveTab] = useState('home');
    const [isPlayerMinimized, setIsPlayerMinimized] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const handleVideoClick = (video: typeof VIDEOS[0]) => {
        setSelectedVideo(video);
        setIsPlayerMinimized(false);
        setIsPlaying(true);
    };

    const closePlayer = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedVideo(null);
        setIsPlaying(false);
    };

    const toggleMinimize = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsPlayerMinimized(!isPlayerMinimized);
    };

    const togglePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (iframeRef.current && iframeRef.current.contentWindow) {
            const command = isPlaying ? 'pauseVideo' : 'playVideo';
            iframeRef.current.contentWindow.postMessage(JSON.stringify({
                event: 'command',
                func: command,
                args: []
            }), '*');
            setIsPlaying(!isPlaying);
        }
    };

    const playNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedVideo) {
            const currentIndex = VIDEOS.findIndex(v => v.id === selectedVideo.id);
            const nextVideo = VIDEOS[(currentIndex + 1) % VIDEOS.length];
            setSelectedVideo(nextVideo);
            setIsPlaying(true);
        }
    };

    return (
        <div className="h-full bg-[#0f0f0f] text-white flex flex-col font-sans relative overflow-hidden" dir="ltr">
            
            {/* Header */}
            <div className="flex justify-between items-center px-4 pt-4 pb-2 bg-[#0f0f0f]/95 z-20 sticky top-0">
                <div className="flex items-center gap-1">
                    <div className="bg-red-600 rounded-lg px-1 py-0.5 flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[6px] border-l-white border-b-[3px] border-b-transparent ml-0.5"></div>
                    </div>
                    <span className="font-bold text-lg tracking-tighter">YouTube</span>
                </div>
                <div className="flex items-center gap-4">
                    <Cast size={20} className="text-white" strokeWidth={1.5} />
                    <Bell size={20} className="text-white" strokeWidth={1.5} />
                    <Search size={20} className="text-white" strokeWidth={1.5} />
                </div>
            </div>

            {/* Categories */}
            <div className="px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-800/50">
                <div className="bg-white text-black px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap">
                    All
                </div>
                {CATEGORIES.slice(1).map(cat => (
                    <div key={cat} className="bg-white/10 text-white px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap border border-white/10">
                        {cat}
                    </div>
                ))}
            </div>

            {/* Main Feed */}
            <div className="flex-1 overflow-y-auto pb-20 no-scrollbar">
                {VIDEOS.map(video => (
                    <div key={video.id} className="mb-6 cursor-pointer" onClick={() => handleVideoClick(video)}>
                        {/* Thumbnail */}
                        <div className="relative aspect-video bg-gray-800">
                            <img src={video.thumbnail} className="w-full h-full object-cover" />
                            <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded font-medium">
                                12:45
                            </div>
                        </div>
                        {/* Meta */}
                        <div className="flex gap-3 px-3 mt-3">
                            <img src={video.avatar} className="w-9 h-9 rounded-full bg-gray-700" />
                            <div className="flex-1">
                                <h3 className="text-sm font-semibold line-clamp-2 leading-tight">{video.title}</h3>
                                <div className="text-xs text-gray-400 mt-1">
                                    {video.channel} • {video.views} • {video.time}
                                </div>
                            </div>
                            <MoreVertical size={16} className="text-white mt-1" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Player Overlay */}
            {selectedVideo && (
                <div 
                    className={`absolute left-0 right-0 bg-[#0f0f0f] z-50 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col
                        ${isPlayerMinimized 
                            ? 'bottom-[60px] h-[60px] border-t border-gray-800' 
                            : 'bottom-0 top-0'
                        }
                    `}
                >
                    {/* Minimized Player View */}
                    {isPlayerMinimized && (
                        <div className="flex items-center h-full px-2" onClick={() => setIsPlayerMinimized(false)}>
                             <div className="w-1/3 h-full p-1 relative">
                                <iframe 
                                    ref={iframeRef}
                                    src={selectedVideo.url} 
                                    className="w-full h-full object-cover pointer-events-none"
                                    title="mini-player"
                                    frameBorder="0"
                                    allow="autoplay; encrypted-media"
                                />
                             </div>
                             <div className="flex-1 px-3 min-w-0">
                                 <h4 className="text-sm font-medium truncate">{selectedVideo.title}</h4>
                                 <p className="text-xs text-gray-400 truncate">{selectedVideo.channel}</p>
                             </div>
                             <div className="flex items-center gap-3 pr-2">
                                <button onClick={togglePlay} className="p-1">
                                    {isPlaying ? <Pause size={20} fill="white" className="text-white"/> : <Play size={20} fill="white" className="text-white"/>}
                                </button>
                                <button onClick={playNext} className="p-1">
                                    <SkipForward size={20} fill="white" className="text-white"/>
                                </button>
                                <button onClick={closePlayer} className="p-1">
                                    <X size={20} className="text-white" />
                                </button>
                             </div>
                        </div>
                    )}

                    {/* Full Player View */}
                    <div className={`flex flex-col h-full ${isPlayerMinimized ? 'hidden' : 'block'}`}>
                        {/* Video Container */}
                        <div className="w-full aspect-video bg-black relative">
                            {/* Drag Handle (Centered to avoid blocking top controls) */}
                            <div className="absolute top-0 left-0 right-0 h-0 z-10 flex justify-center overflow-visible">
                                <button 
                                    onClick={toggleMinimize}
                                    className="bg-black/50 backdrop-blur-md rounded-b-xl px-6 pb-1 pt-0.5 hover:bg-black/70 transition-colors shadow-lg border-b border-white/10 group cursor-pointer"
                                >
                                    <ChevronDown size={20} className="text-white group-hover:scale-110 transition-transform" />
                                </button>
                            </div>
                            
                            {!isPlayerMinimized && (
                                <iframe 
                                    ref={iframeRef}
                                    src={selectedVideo.url} 
                                    className="w-full h-full" 
                                    title="player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            )}
                        </div>

                        {/* Video Details */}
                        <div className="flex-1 overflow-y-auto p-4">
                            <h1 className="text-lg font-bold leading-tight mb-2">{selectedVideo.title}</h1>
                            <div className="flex items-center text-xs text-gray-400 mb-4">
                                <span>{selectedVideo.views}</span>
                                <span className="mx-1">•</span>
                                <span>{selectedVideo.time}</span>
                                <span className="mx-1">•</span>
                                <span className="text-white font-medium">more</span>
                            </div>

                            {/* Channel Bar */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <img src={selectedVideo.avatar} className="w-9 h-9 rounded-full" />
                                    <div>
                                        <h3 className="font-bold text-sm">{selectedVideo.channel}</h3>
                                        <p className="text-xs text-gray-400">1.2M subscribers</p>
                                    </div>
                                </div>
                                <button className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-bold">
                                    Subscribe
                                </button>
                            </div>

                            {/* Actions Scroll */}
                            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
                                <button className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-medium">
                                    <ThumbsUp size={16} /> 12K
                                </button>
                                <button className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-medium">
                                    <Share2 size={16} /> Share
                                </button>
                                <button className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-medium">
                                    <Download size={16} /> Download
                                </button>
                            </div>

                            {/* Comments Teaser */}
                            <div className="bg-white/5 rounded-xl p-3 mb-4" onClick={toggleMinimize}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold text-sm">Comments</span>
                                    <span className="text-xs text-gray-400">1.4K</span>
                                </div>
                                <div className="flex gap-2 items-center">
                                    <div className="w-6 h-6 rounded-full bg-purple-500 text-[10px] flex items-center justify-center font-bold">U</div>
                                    <p className="text-xs truncate text-gray-300">This is exactly what I was looking for! Thanks.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Nav */}
            <div className="h-[60px] bg-[#0f0f0f] border-t border-gray-800 flex justify-around items-center text-[10px] text-gray-400 z-30 fixed bottom-0 left-0 right-0">
                <button 
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-white' : ''}`}
                >
                    <Home size={22} strokeWidth={activeTab === 'home' ? 2.5 : 1.5} fill={activeTab === 'home' ? "currentColor" : "none"} />
                    <span>Home</span>
                </button>
                <button 
                    onClick={() => setActiveTab('shorts')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'shorts' ? 'text-white' : ''}`}
                >
                    <Compass size={22} strokeWidth={1.5} />
                    <span>Shorts</span>
                </button>
                <button className="flex flex-col items-center justify-center">
                    <PlusCircle size={36} strokeWidth={1} className="text-white" />
                </button>
                <button 
                    onClick={() => setActiveTab('sub')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'sub' ? 'text-white' : ''}`}
                >
                    <PlaySquare size={22} strokeWidth={1.5} />
                    <span>Subscriptions</span>
                </button>
                <button 
                    onClick={() => setActiveTab('you')}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'you' ? 'text-white' : ''}`}
                >
                    <User size={22} strokeWidth={1.5} />
                    <span>You</span>
                </button>
            </div>
        </div>
    );
};

export default YoutubeApp;
