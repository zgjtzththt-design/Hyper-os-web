
import React, { useState, useEffect } from 'react';
import { Battery, Bell, Music, Cloud, Calendar, Fingerprint } from 'lucide-react';
import { AODSettings, Song } from '../types';

interface AlwaysOnDisplayProps {
    onWake: () => void;
    settings?: AODSettings;
    currentSong?: Song | null;
    isPlaying?: boolean;
    wallpaper?: string; // Add wallpaper prop
}

const AlwaysOnDisplay: React.FC<AlwaysOnDisplayProps> = ({ onWake, settings, currentSong, isPlaying, wallpaper }) => {
    const [time, setTime] = useState(new Date());
    const [offset, setOffset] = useState({ x: 0, y: 0 }); // For burn-in protection movement

    const dimming = settings?.dimming ?? 0.7;
    const showNotifications = settings?.showNotifications ?? true;
    const types = settings?.notificationTypes ?? { phone: true, message: true, app: true };
    const customBg = settings?.backgroundImage;
    const clockStyle = settings?.clockStyle || 'classic';
    const showMusic = settings?.showMusic ?? true;
    const showWallpaper = settings?.showWallpaper ?? false;

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const update = () => {
            setTime(new Date());
            
            // Subtle pixel shift to prevent burn-in (simulated)
            setOffset({
                x: Math.floor(Math.random() * 8) - 4,
                y: Math.floor(Math.random() * 12) - 6
            });
        };
        
        update(); // Initial
        const i = setInterval(update, 60000); // Update every minute
        
        // Trigger mount animation
        setTimeout(() => setIsMounted(true), 50);
        
        return () => clearInterval(i);
    }, []);

    // Format helpers
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const lang = 'ar-EG';
    const dateStr = time.toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' });

    // --- Renderers ---

    const renderAnalogClock = () => {
        const h = time.getHours() % 12;
        const m = time.getMinutes();
        const hDeg = (h * 30) + (m / 2);
        const mDeg = m * 6;

        return (
            <div className="relative w-64 h-64 rounded-full border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.02)] backdrop-blur-sm bg-white/5">
                {/* Dial Markers */}
                {[...Array(12)].map((_, i) => (
                    <div 
                        key={i} 
                        className={`absolute w-0.5 ${i % 3 === 0 ? 'h-4 bg-white/60' : 'h-2 bg-white/20'}`}
                        style={{ 
                            transform: `rotate(${i * 30}deg) translateY(-116px)`,
                            transformOrigin: '50% 120px'
                        }}
                    ></div>
                ))}
                
                {/* Hands */}
                <div 
                    className="absolute w-1 h-14 bg-white/90 rounded-full shadow-md origin-bottom"
                    style={{ transform: `rotate(${hDeg}deg) translateY(-50%)` }}
                ></div>
                <div 
                    className="absolute w-0.5 h-24 bg-blue-400 rounded-full shadow-md origin-bottom opacity-90"
                    style={{ transform: `rotate(${mDeg}deg) translateY(-50%)` }}
                ></div>
                
                {/* Center Dot */}
                <div className="w-2 h-2 bg-white rounded-full z-10 shadow-sm border-2 border-black"></div>
            </div>
        );
    };

    const renderDigitalBold = () => (
        <div className="flex flex-col items-center leading-none">
            <span className="text-[140px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-transparent tracking-tighter" style={{ fontFamily: 'Inter' }}>
                {hours}
            </span>
            <span className="text-[140px] font-black text-white/10 -mt-12 tracking-tighter" style={{ fontFamily: 'Inter' }}>
                {minutes}
            </span>
        </div>
    );

    const renderStacked = () => (
        <div className="flex flex-col items-start px-8">
            <span className="text-8xl font-thin text-white/80" style={{ fontFamily: "'Cairo', sans-serif" }}>{hours}</span>
            <span className="text-8xl font-bold text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>{minutes}</span>
            <div className="w-12 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 mb-2"></div>
        </div>
    );

    const renderClassic = () => (
        <div className="flex flex-col items-center">
            <h1 className="text-8xl font-thin tracking-wider text-gray-100 drop-shadow-2xl" style={{ fontFamily: "'Inter', sans-serif" }}>
                {hours}:{minutes}
            </h1>
        </div>
    );

    // --- OriginOS Styles ---

    const renderOriginTextile = () => (
        <div className="flex flex-col items-center relative">
            {/* Textile Texture Overlay */}
            <div className="absolute inset-0 z-20 pointer-events-none opacity-20 mix-blend-overlay" 
                 style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '4px 4px' }}></div>
            
            <div className="relative z-10 flex flex-col items-center leading-[0.85]">
                <span className="text-[160px] font-black text-transparent bg-clip-text bg-gradient-to-tr from-[#e2e2e2] to-[#999]" style={{ fontFamily: "'Abril Fatface', cursive" }}>
                    {hours}
                </span>
                <span className="text-[160px] font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d4bd9b] to-[#a88b60]" style={{ fontFamily: "'Abril Fatface', cursive" }}>
                    {minutes}
                </span>
            </div>
            <p className="mt-4 font-serif italic text-gray-400 text-lg">{dateStr}</p>
        </div>
    );

    const renderOriginGlass = () => (
        <div className="flex flex-col gap-4 w-full px-6">
            {/* Glass Card Clock */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[32px] flex flex-col items-center justify-center shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/30 rounded-full blur-2xl group-hover:bg-blue-500/50 transition-colors duration-1000"></div>
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-purple-500/30 rounded-full blur-2xl group-hover:bg-purple-500/50 transition-colors duration-1000"></div>
                
                <h1 className="text-7xl font-bold tracking-tight z-10 relative" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {hours}<span className="animate-pulse text-blue-400">:</span>{minutes}
                </h1>
                <p className="text-sm font-medium text-gray-300 mt-1 uppercase tracking-widest z-10">{dateStr}</p>
            </div>

            {/* Weather / Status Mini Glass Cards */}
            <div className="flex gap-4">
                <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-4 flex items-center justify-center gap-2">
                    <Cloud size={20} className="text-blue-300" />
                    <span className="text-sm font-medium">24°</span>
                </div>
                <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-4 flex items-center justify-center gap-2">
                    <Battery size={20} className="text-green-300" />
                    <span className="text-sm font-medium">85%</span>
                </div>
            </div>
        </div>
    );

    // Determine if layout should align left (stacked) or center
    const isStacked = clockStyle === 'text_stacked';

    return (
        <div 
            className="absolute inset-0 z-[60] bg-black text-gray-400 flex flex-col items-center justify-between py-16 cursor-pointer select-none overflow-hidden transition-opacity duration-1000"
            onClick={onWake}
        >
            {/* --- Background Layers --- */}
            
            {/* 1. User Wallpaper (Full Screen AOD) */}
            {showWallpaper && wallpaper && (
                <div className="absolute inset-0 animate-in fade-in zoom-in-95 duration-1000">
                    <img 
                        src={wallpaper} 
                        className="w-full h-full object-cover grayscale opacity-30 blur-sm transition-all duration-1000" 
                        alt="AOD Wallpaper"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
            )}

            {/* 2. Custom AOD Image (Specific to AOD settings) */}
            {customBg && !showWallpaper && (
                <div className="absolute inset-0 animate-in fade-in zoom-in-95 duration-700">
                    <div 
                        className="absolute inset-0 bg-cover bg-center grayscale"
                        style={{ 
                            backgroundImage: `url(${customBg})`,
                            opacity: dimming * 0.3 
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
                </div>
            )}

            {/* --- Line Animation Effect --- */}
            <div className={`absolute inset-0 flex items-center justify-center pointer-events-none z-[100] transition-all duration-1000 ${isStacked ? 'items-start px-8' : ''}`}
                style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`
                }}
            >
                <div 
                    className="bg-white/20 backdrop-blur-md transition-all duration-1000 ease-out"
                    style={{
                        width: '2px',
                        height: '100%',
                        transform: `scaleY(${dimming > 0.5 ? 1 : 0.4})`, // Shrink line when dimming
                        opacity: dimming > 0.5 ? 0 : 1, // Show line only when dimmed (AOD active)
                    }}
                ></div>
            </div>

            {/* --- Main Content (Clock & Date) --- */}
            <div 
                className={`flex flex-col gap-6 mt-12 transition-all duration-1000 ease-out z-10 w-full ${isStacked ? 'items-start' : 'items-center'}`}
                style={{ 
                    opacity: isMounted ? dimming : 0,
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale3d(${isMounted ? 0.9 : 1.1}, ${isMounted ? 0.9 : 1.1}, 1)`,
                    filter: dimming < 0.5 ? 'brightness(0.5)' : 'none' // Darken content slightly
                }}
            >
                {/* CLOCK RENDERER */}
                {clockStyle === 'analog' && renderAnalogClock()}
                {clockStyle === 'digital_bold' && renderDigitalBold()}
                {clockStyle === 'text_stacked' && renderStacked()}
                {clockStyle === 'classic' && renderClassic()}
                {clockStyle === 'origin_textile' && renderOriginTextile()}
                {clockStyle === 'origin_glass' && renderOriginGlass()}

                {/* Standard Date (Hidden for styles that include it) */}
                {clockStyle !== 'origin_textile' && clockStyle !== 'origin_glass' && (
                    <p className={`text-base font-medium opacity-80 drop-shadow-md text-gray-300 uppercase tracking-widest flex items-center gap-2 ${isStacked ? 'px-8' : ''}`}>
                        <Calendar size={14} /> {dateStr}
                    </p>
                )}

                {/* NOTIFICATIONS */}
                {showNotifications && (
                    <div className={`flex gap-4 mt-2 opacity-70 ${isStacked ? 'px-8' : ''}`}>
                         {types.app && (
                            <div className="w-8 h-8 rounded-full bg-gray-800/60 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-sm">
                                <Bell size={14} className="text-white" />
                            </div>
                        )}
                        {types.phone && (
                            <div className="w-8 h-8 rounded-full bg-gray-800/60 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-sm">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            </div>
                        )}
                        {types.message && (
                            <div className="w-8 h-8 rounded-full bg-gray-800/60 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-sm">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* --- Bottom Section (Music, Battery, Fingerprint) --- */}
            <div 
                className="w-full px-6 mb-12 flex flex-col items-center gap-6 animate-in fade-in duration-1000 delay-300 fill-mode-both z-10"
                style={{ opacity: dimming * 0.9 }}
            >
                {/* Music Player (OriginOS Style Card) */}
                {showMusic && currentSong && (
                    <div className="w-full flex items-center gap-4 bg-white/10 backdrop-blur-xl p-3 rounded-[24px] border border-white/10 shadow-lg relative overflow-hidden">
                        {/* Audio Wave BG */}
                        <div className="absolute right-0 bottom-0 opacity-10">
                             <div className="flex gap-1 items-end h-10">
                                 {[...Array(5)].map((_, i) => (
                                     <div key={i} className="w-1 bg-white animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDuration: `${0.5 + Math.random()}s` }}></div>
                                 ))}
                             </div>
                        </div>

                        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
                            <img src={currentSong.cover} className="w-full h-full object-cover grayscale opacity-80" />
                        </div>
                        <div className="flex-1 min-w-0 z-10">
                            <h4 className="text-white text-xs font-bold truncate">{currentSong.title}</h4>
                            <p className="text-gray-400 text-[10px] truncate">{currentSong.artist}</p>
                        </div>
                        {isPlaying && (
                            <div className="flex gap-[2px] items-end h-3 pr-2 opacity-80 z-10">
                                <div className="w-[2px] bg-blue-400 h-full animate-[bounce_1s_infinite]"></div>
                                <div className="w-[2px] bg-blue-400 h-2/3 animate-[bounce_1.5s_infinite]"></div>
                                <div className="w-[2px] bg-blue-400 h-1/3 animate-[bounce_0.8s_infinite]"></div>
                            </div>
                        )}
                    </div>
                )}

                {/* Fingerprint Hint (If supported by device simulation) */}
                <div className="animate-pulse opacity-50">
                    <Fingerprint size={40} className="text-white/30" />
                </div>
            </div>
        </div>
    );
};

export default AlwaysOnDisplay;
