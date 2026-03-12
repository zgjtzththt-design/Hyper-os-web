
import React, { useState, useEffect, useRef } from 'react';
import { Lock, Unlock, Pause, Play, Music, Timer, X } from 'lucide-react';
import { Song, NotchSettings } from '../types';

interface DynamicIslandProps {
    isUnlocking: boolean;
    locked: boolean;
    currentSong: Song | null;
    isPlaying: boolean;
    onTogglePlay: () => void;
    stopwatchActive?: boolean;
    startTime?: number | null;
    accumulated?: number;
    onToggleStopwatch?: () => void;
    onResetStopwatch?: () => void;
    isEditing?: boolean;
    notchSettings: NotchSettings;
    onExpandedChange?: (expanded: boolean) => void;
    isBooting?: boolean;
}

const DynamicIsland: React.FC<DynamicIslandProps> = ({ 
    isUnlocking, locked, currentSong, isPlaying, onTogglePlay,
    stopwatchActive, startTime, accumulated, onToggleStopwatch, onResetStopwatch, isEditing,
    notchSettings, onExpandedChange, isBooting
}) => {
    const [expandedApp, setExpandedApp] = useState<'music' | 'stopwatch' | null>(null);
    
    // Local display time
    const [elapsedTime, setElapsedTime] = useState(accumulated || 0);
    const rafRef = useRef<number>();

    // Local Timer Logic
    useEffect(() => {
        if (stopwatchActive && startTime) {
            const loop = () => {
                setElapsedTime((accumulated || 0) + (Date.now() - startTime));
                rafRef.current = requestAnimationFrame(loop);
            };
            rafRef.current = requestAnimationFrame(loop);
        } else {
            setElapsedTime(accumulated || 0);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        }
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [stopwatchActive, startTime, accumulated]);

    const hasMusic = isPlaying && !locked;
    const hasStopwatch = (accumulated || 0) > 0 || stopwatchActive;
    
    let primaryApp: 'idle' | 'faceid' | 'music' | 'stopwatch' = 'idle';
    let secondaryApp: 'music' | 'stopwatch' | null = null;

    if (isUnlocking) {
        primaryApp = 'faceid';
    } else if (hasMusic && hasStopwatch) {
        primaryApp = 'stopwatch';
        secondaryApp = 'music';
    } else if (hasStopwatch) {
        primaryApp = 'stopwatch';
    } else if (hasMusic) {
        primaryApp = 'music';
    }

    useEffect(() => {
        if (expandedApp === 'music' && !hasMusic) {
            setExpandedApp(null);
            onExpandedChange?.(false);
        }
        if (expandedApp === 'stopwatch' && !hasStopwatch) {
            setExpandedApp(null);
            onExpandedChange?.(false);
        }
        if (primaryApp === 'idle') {
            setExpandedApp(null);
            onExpandedChange?.(false);
        }
    }, [hasMusic, hasStopwatch, primaryApp, expandedApp, onExpandedChange]);

    const handleExpand = (app: 'music' | 'stopwatch') => {
        if (expandedApp === app) {
            setExpandedApp(null);
            onExpandedChange?.(false);
        } else {
            setExpandedApp(app);
            onExpandedChange?.(true);
        }
    };

    const isExpanded = expandedApp !== null;

    // Helper format for stopwatch (MM:SS.ms)
    const formatTime = (ms: number = 0) => {
        const totalSeconds = Math.floor(ms / 1000);
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;
        const cs = Math.floor((ms % 1000) / 10);
        return `${m}:${s.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
    };

    const formatTimeCompact = (ms: number = 0) => {
        const totalSeconds = Math.floor(ms / 1000);
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    // Calculate dimensions based on state
    const getDimensions = () => {
        if (primaryApp === 'faceid') return { width: '120px', height: '32px', borderRadius: '24px' };
        
        if (expandedApp === 'stopwatch') return { width: '360px', height: '160px', borderRadius: '44px' };
        if (expandedApp === 'music') return { width: '340px', height: '180px', borderRadius: '44px' };

        if (secondaryApp) {
            return { width: '240px', height: '32px', borderRadius: '24px' };
        }

        if (primaryApp === 'stopwatch') {
            return { width: '140px', height: '32px', borderRadius: '24px' };
        }

        if (primaryApp === 'music') {
            return { width: '160px', height: '32px', borderRadius: '24px' };
        }
        
        // Idle - Customizable Notch
        return { 
            width: `${notchSettings.width}${notchSettings.unit}`, 
            height: `${notchSettings.height}${notchSettings.unit}`, 
            borderRadius: `${notchSettings.borderRadius}px` 
        }; 
    };

    const dims = getDimensions();

    if (isBooting) return null;

    return (
        <div 
            className={`absolute top-3 left-1/2 -translate-x-1/2 bg-black z-[300] flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${primaryApp !== 'idle' ? 'cursor-pointer' : ''} ${isEditing ? 'pointer-events-none opacity-50' : ''} shadow-[0_0_0_1px_rgba(255,255,255,0.05)]`}
            style={{
                width: dims.width,
                height: dims.height,
                borderRadius: dims.borderRadius,
                boxShadow: isExpanded ? '0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)' : '0 0 0 1px rgba(255,255,255,0.05)'
            }}
            onClick={() => {
                if (!isExpanded && primaryApp !== 'idle' && primaryApp !== 'faceid') {
                    handleExpand(primaryApp as 'music' | 'stopwatch');
                }
            }}
        >
            {/* --- Front Camera Hardware --- */}
            <div 
                className={`absolute top-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-500 ease-out z-[5] pointer-events-none
                    ${primaryApp === 'idle' 
                        ? 'left-1/2 -translate-x-1/2' // Centered in circle
                        : 'w-[16px] h-[16px] right-[20px]' // Shift right in expanded
                    }
                `}
                style={{ 
                    background: '#080808',
                    width: primaryApp === 'idle' ? `${Math.min(22, notchSettings.height * 0.8)}px` : undefined,
                    height: primaryApp === 'idle' ? `${Math.min(22, notchSettings.height * 0.8)}px` : undefined
                }}
            >
                <div className="w-full h-full rounded-full border border-[#1a1a1a] flex items-center justify-center overflow-hidden shadow-inner">
                    <div className="w-[60%] h-[60%] bg-[#0f0f15] rounded-full relative shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]">
                        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-blue-400/40 rounded-full blur-[0.5px]"></div>
                        <div className="absolute bottom-[20%] left-[20%] w-[15%] h-[15%] bg-purple-500/20 rounded-full blur-[0.5px]"></div>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="w-full h-full relative overflow-hidden z-10">
                
                {/* Mode: Face ID */}
                {primaryApp === 'faceid' && (
                    <div className="absolute inset-0 flex items-center justify-center gap-2 animate-in fade-in duration-300 pl-4">
                        {locked 
                            ? <Lock size={14} className="text-white fill-white" />
                            : <Unlock size={14} className="text-green-500 fill-green-500" />
                        }
                    </div>
                )}

                {/* Unexpanded Multi-App or Single App */}
                {!isExpanded && primaryApp !== 'idle' && primaryApp !== 'faceid' && (
                    <div className="absolute inset-0 flex items-center justify-between px-2 animate-in fade-in duration-500">
                        {/* Left Side */}
                        <div 
                            className="flex items-center gap-2 pl-1 h-full z-20"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                handleExpand(primaryApp as 'music' | 'stopwatch'); 
                            }}
                        >
                            {primaryApp === 'stopwatch' && (
                                <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                                    <Timer size={12} className="text-white" />
                                </div>
                            )}
                            {primaryApp === 'music' && (
                                currentSong?.cover ? (
                                    <img src={currentSong.cover} className="w-5 h-5 rounded-full object-cover" />
                                ) : (
                                    <div className="w-5 h-5 bg-gray-800 rounded-full flex items-center justify-center"><Music size={12} className="text-white"/></div>
                                )
                            )}
                            
                            {/* If 2 apps, show primary text on left to save space */}
                            {secondaryApp && primaryApp === 'stopwatch' && (
                                <span className="text-orange-500 font-mono text-xs font-bold">
                                    {formatTimeCompact(elapsedTime)}
                                </span>
                            )}
                            {secondaryApp && primaryApp === 'music' && (
                                <div className="flex items-center gap-1">
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_1s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-4 animate-[pulse_1.5s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_0.8s_infinite]"></div>
                                </div>
                            )}
                        </div>

                        {/* Right Side */}
                        <div 
                            className="flex items-center pr-1 gap-2 h-full z-20"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                if (secondaryApp) handleExpand(secondaryApp);
                                else handleExpand(primaryApp as 'music' | 'stopwatch');
                            }}
                        >
                            {/* If 1 app, show primary text/icon on right */}
                            {!secondaryApp && primaryApp === 'stopwatch' && (
                                <span className="text-orange-500 font-mono text-xs font-bold pr-2">
                                    {formatTimeCompact(elapsedTime)}
                                </span>
                            )}
                            {!secondaryApp && primaryApp === 'music' && (
                                <div className="flex items-center gap-1 pr-2">
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_1s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-4 animate-[pulse_1.5s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_0.8s_infinite]"></div>
                                </div>
                            )}

                            {/* If 2 apps, show secondary app on right */}
                            {secondaryApp === 'music' && (
                                <div className="flex items-center gap-1 pr-1">
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_1s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-4 animate-[pulse_1.5s_infinite]"></div>
                                    <div className="w-[2px] bg-green-500 h-2 animate-[pulse_0.8s_infinite]"></div>
                                </div>
                            )}
                            {secondaryApp === 'stopwatch' && (
                                <div className="flex items-center gap-1 pr-1">
                                    <span className="text-orange-500 font-mono text-xs font-bold">
                                        {formatTimeCompact(elapsedTime)}
                                    </span>
                                    <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                                        <Timer size={12} className="text-white" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Expanded State: Stopwatch */}
                {expandedApp === 'stopwatch' && (
                    <div className="w-full h-full p-6 flex flex-col text-white animate-in zoom-in duration-300">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-sm font-bold">Stopwatch</span>
                            </div>
                            <div className="text-4xl font-mono font-bold text-orange-500">
                                {formatTime(elapsedTime)}
                            </div>
                        </div>
                        
                        <div className="mt-auto w-full h-12 flex items-center justify-center mb-4">
                            {stopwatchActive && (
                                <div className="w-8 h-8 border-4 border-gray-700 border-t-orange-500 rounded-full animate-spin"></div>
                            )}
                        </div>

                        <div className="flex items-center justify-center gap-12">
                             <button 
                                onClick={(e) => { e.stopPropagation(); onResetStopwatch?.(); setExpandedApp(null); onExpandedChange?.(false); }} 
                                className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center active:bg-gray-600"
                             >
                                <X size={24} className="text-gray-300" />
                             </button>
                             <button 
                                onClick={(e) => { e.stopPropagation(); onToggleStopwatch?.(); }} 
                                className={`w-14 h-14 rounded-full flex items-center justify-center active:scale-95 ${stopwatchActive ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}
                             >
                                {stopwatchActive 
                                    ? <Pause size={28} fill="currentColor" /> 
                                    : <Play size={28} fill="currentColor" className="ml-1" />
                                }
                             </button>
                        </div>
                    </div>
                )}

                {/* Expanded State: Music */}
                {expandedApp === 'music' && (
                    <div className="w-full h-full p-6 flex flex-col text-white animate-in zoom-in duration-300">
                        <div className="flex gap-4">
                            <img src={currentSong?.cover} className="w-16 h-16 rounded-2xl shadow-lg object-cover" />
                            <div className="flex-1 min-w-0 pt-1 text-left">
                                <h3 className="font-bold text-lg leading-tight truncate">{currentSong?.title}</h3>
                                <p className="text-gray-400 text-sm truncate">{currentSong?.artist}</p>
                            </div>
                        </div>
                        
                        <div className="mt-6 w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-white w-1/3 rounded-full"></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                            <span>1:23</span>
                            <span>{currentSong?.duration}</span>
                        </div>

                        <div className="flex items-center justify-center gap-8 mt-auto">
                             <button onClick={(e) => { e.stopPropagation(); onTogglePlay(); }} className="active:scale-90 transition-transform">
                                {isPlaying 
                                    ? <Pause size={36} fill="white" /> 
                                    : <Play size={36} fill="white" className="ml-1" />
                                }
                             </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DynamicIsland;
