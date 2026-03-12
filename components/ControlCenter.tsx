
import React, { useState, useRef, useEffect } from 'react';
import { Wifi, Bluetooth, Signal, Flashlight, Moon, RotateCw, Plane, Smartphone, MapPin, Layers, Sun, Volume2, Music, SkipBack, SkipForward, Play, Pause, X, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { ControlCenterSettings, Song, AnimationSettings } from '../types';
import { playSound } from '../utils/SoundManager';

interface ControlCenterProps {
    isOpen: boolean;
    onClose: () => void;
    settings?: ControlCenterSettings;
    currentSong?: Song | null;
    isPlaying?: boolean;
    onTogglePlay?: () => void;
    onNext?: () => void;
    onPrev?: () => void;
    animationSettings?: AnimationSettings;
}

// Custom Elastic Slider Component to match the provided JS logic
const ElasticSlider = ({ icon: Icon, value, onChange, min = 0, max = 100 }: any) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState(false);
    const startY = useRef(0);
    const startHeight = useRef(0);
    const containerHeight = useRef(0);

    const handlePointerDown = (e: React.PointerEvent) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        startY.current = e.clientY;
        if (innerRef.current && containerRef.current) {
            startHeight.current = innerRef.current.offsetHeight;
            containerHeight.current = containerRef.current.offsetHeight;
        }
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!dragging || !containerRef.current || !innerRef.current) return;

        const diffY = startY.current - e.clientY;
        let newHeight = startHeight.current + diffY;
        const h = containerHeight.current;

        // Elastic Effect Logic
        if (newHeight < 0) {
            const overflow = Math.abs(newHeight);
            const scaleX = 1 - Math.min(overflow / 200, 0.05);
            const scaleY = 1 + Math.min(overflow / 200, 0.1);
            containerRef.current.style.transformOrigin = "top";
            containerRef.current.style.transform = `scale(${scaleX}, ${scaleY})`;
            newHeight = 0;
        } else if (newHeight > h) {
            const overflow = newHeight - h;
            const scaleX = 1 - Math.min(overflow / 200, 0.05);
            const scaleY = 1 + Math.min(overflow / 200, 0.1);
            containerRef.current.style.transformOrigin = "bottom";
            containerRef.current.style.transform = `scale(${scaleX}, ${scaleY})`;
            newHeight = h;
        } else {
            containerRef.current.style.transform = "scale(1, 1)";
        }

        // Calculate Percentage
        let percent = (newHeight / h) * 100;
        percent = Math.max(min, Math.min(max, percent));
        onChange(Math.round(percent));
    };

    const handlePointerUp = () => {
        setDragging(false);
        if (containerRef.current) {
            containerRef.current.style.transform = "scale(1, 1)";
            containerRef.current.style.transition = "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
            setTimeout(() => {
                if(containerRef.current) containerRef.current.style.transition = "none";
            }, 500);
        }
    };

    return (
        <div 
            ref={containerRef}
            className="relative w-full h-full bg-black/10 backdrop-blur-md rounded-[24px] overflow-hidden flex flex-col justify-end group shadow-sm touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <div 
                ref={innerRef}
                className="absolute bottom-0 left-0 right-0 bg-white/90 w-full transition-all duration-75 ease-linear rounded-[20px]"
                style={{ height: `${value}%` }}
            ></div>
            <div className="relative z-10 w-full p-4 flex flex-col items-center gap-2 pointer-events-none mix-blend-difference text-white">
                <Icon size={24} />
            </div>
        </div>
    );
};

// Animated Item Wrapper
const AnimatedItem = ({ children, index, isOpen, className, onClick, type = 'slide' }: any) => {
    // Determine animation based on type
    let closedStyle = {};
    let openStyle = { transform: 'translate3d(0,0,0) scale(1)', opacity: 1 };
    let delay = isOpen ? index * 40 : (15 - index) * 20;

    switch (type) {
        case 'zoom':
            closedStyle = { transform: 'scale(0.5)', opacity: 0 };
            break;
        case 'fade':
            closedStyle = { transform: 'scale(1)', opacity: 0 };
            break;
        case 'elastic':
            closedStyle = { transform: `translateY(${index * 20 + 50}px) scale(0.8)`, opacity: 0 };
            delay = isOpen ? index * 60 : 0;
            break;
        case 'slide':
        default:
            closedStyle = { transform: `translateY(${index < 2 ? 60 : 30}px) scale(0.9)`, opacity: 0 };
            break;
    }
    
    return (
        <div 
            onClick={onClick}
            className={`transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) ${className}`}
            style={{
                ... (isOpen ? openStyle : closedStyle),
                transitionDelay: `${delay}ms`,
                zIndex: isOpen ? 10 : 0,
                willChange: 'transform, opacity',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                WebkitTransformStyle: 'preserve-3d',
                transformStyle: 'preserve-3d'
            }}
        >
            {children}
        </div>
    );
};

const ControlCenter: React.FC<ControlCenterProps> = ({ isOpen, onClose, settings, currentSong, isPlaying, onTogglePlay, onNext, onPrev, animationSettings }) => {
    const [brightness, setBrightness] = useState(80);
    const [volume, setVolume] = useState(60);
    const [toggles, setToggles] = useState({
        wifi: true,
        bluetooth: true,
        data: true,
        flashlight: false,
        dnd: false,
        rotate: false,
        airplane: false,
        location: false,
        hotspot: false,
    });

    // Gesture State
    const touchStartY = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const toggle = (key: keyof typeof toggles) => {
        playSound('toggle');
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    // Gesture Handling for Closing
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartY.current === null) return;
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchEndY - touchStartY.current;

        // Swipe UP to close (threshold 50px)
        if (deltaY < -50) {
            onClose();
        }
        touchStartY.current = null;
    };

    const showFlashlight = settings?.showFlashlight ?? true;
    const showDnd = settings?.showDnd ?? true;
    const showRotate = settings?.showRotate ?? true;
    const showAirplane = settings?.showAirplane ?? true;
    const showHotspot = settings?.showHotspot ?? true;
    const showLocation = settings?.showLocation ?? true;

    const animType = animationSettings?.controlCenterType || 'slide';
    const blurAmount = animationSettings?.controlCenterBlur !== undefined ? animationSettings.controlCenterBlur : 40;

    return (
        <div 
            ref={containerRef}
            className={`absolute inset-0 z-[350] h-full w-full overflow-hidden transition-all duration-500 ease-out
            ${isOpen ? 'pointer-events-auto bg-black/20' : 'pointer-events-none bg-transparent'}`}
            style={{ 
                // We don't translate the container itself anymore to allow the inner items to fly in
                opacity: isOpen ? 1 : 0.01,
                backdropFilter: isOpen ? `blur(${blurAmount}px)` : 'blur(0px)'
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
        <motion.div 
            className="relative w-full h-full p-5 pt-12 flex flex-col gap-4 font-sans select-none"
            onClick={(e) => e.stopPropagation()} 
            animate={{ opacity: isOpen ? 1 : 0.01 }}
        >
            {/* Header (Date & Close) */}
            <div className="flex justify-between items-center px-1 mb-2">
                <div className="flex flex-col">
                    <motion.span 
                        layoutId="cc-clock"
                        className="text-3xl font-light text-white tracking-wide font-['Cairo']"
                    >
                        {currentTime.getHours()}:{currentTime.getMinutes().toString().padStart(2, '0')}
                    </motion.span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer active:scale-95 transition-transform pointer-events-auto" onClick={onClose}>
                    <X size={20} className="text-white" />
                </div>
            </div>

                {/* --- Main Grid Layout --- */}
                
                {/* Top Section: Large Tiles (Connectivity) */}
                <div className="grid grid-cols-2 gap-3">
                    <AnimatedItem index={0} isOpen={isOpen} type={animType} onClick={() => toggle('wifi')}>
                        <div className={`rounded-[28px] p-4 h-24 flex flex-col justify-between cursor-pointer active:scale-95 transition-all backdrop-blur-xl ${toggles.wifi ? 'bg-blue-500/90 text-white' : 'bg-white/10 text-white'}`}>
                            <Wifi size={28} className={toggles.wifi ? 'opacity-100' : 'opacity-50'} />
                            <div>
                                <span className="text-sm font-bold block">Wi-Fi</span>
                                <span className="text-[11px] opacity-80 block">{toggles.wifi ? 'Connected' : 'Off'}</span>
                            </div>
                        </div>
                    </AnimatedItem>

                    <AnimatedItem index={1} isOpen={isOpen} type={animType} onClick={() => toggle('bluetooth')}>
                        <div className={`rounded-[28px] p-4 h-24 flex flex-col justify-between cursor-pointer active:scale-95 transition-all backdrop-blur-xl ${toggles.bluetooth ? 'bg-blue-400/90 text-white' : 'bg-white/10 text-white'}`}>
                            <Bluetooth size={28} className={toggles.bluetooth ? 'opacity-100' : 'opacity-50'} />
                            <div>
                                <span className="text-sm font-bold block">Bluetooth</span>
                                <span className="text-[11px] opacity-80 block">{toggles.bluetooth ? 'On' : 'Off'}</span>
                            </div>
                        </div>
                    </AnimatedItem>
                </div>

                {/* Row 2: Media Player & Sliders */}
                <div className="flex gap-3 h-32">
                    {/* Square Music Player (Left) */}
                    <AnimatedItem index={2} isOpen={isOpen} type={animType} className="w-[120px]">
                        <div className="bg-white/10 backdrop-blur-xl rounded-[24px] p-4 flex flex-col justify-between h-full">
                            <div className="w-10 h-10 rounded-xl bg-white/10 overflow-hidden relative">
                                {currentSong ? (
                                    <img src={currentSong.cover} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full"><Music size={20} className="text-gray-400"/></div>
                                )}
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="text-xs font-bold text-white truncate">{currentSong?.title || 'Not Playing'}</div>
                                <div className="text-[10px] text-gray-400 truncate">{currentSong?.artist || 'Spotify'}</div>
                            </div>
                        </div>
                    </AnimatedItem>

                    {/* Vertical Sliders (Right) */}
                    <div className="flex-1 flex gap-3">
                        <AnimatedItem index={7} isOpen={isOpen} type={animType} className="flex-1">
                            <ElasticSlider icon={Sun} value={brightness} onChange={setBrightness} />
                        </AnimatedItem>
                        <AnimatedItem index={8} isOpen={isOpen} type={animType} className="flex-1">
                            <ElasticSlider icon={Volume2} value={volume} onChange={setVolume} />
                        </AnimatedItem>
                    </div>
                </div>

                {/* Row 4: 8 Larger Circular Toggles */}
                <div className="grid grid-cols-4 gap-3 px-1 mt-2">
                    {[
                        { icon: Signal, label: 'Data', key: 'data' },
                        { icon: Flashlight, label: 'Flash', key: 'flashlight' },
                        { icon: Moon, label: 'DND', key: 'dnd' },
                        { icon: RotateCw, label: 'Rotate', key: 'rotate' },
                        { icon: Plane, label: 'Air', key: 'airplane' },
                        { icon: MapPin, label: 'Loc', key: 'location' },
                        { icon: Smartphone, label: 'Hot', key: 'hotspot' },
                        { icon: Layers, label: 'Layers', key: 'layers' }
                    ].map((item, i) => (
                        <AnimatedItem key={i} index={3 + i} isOpen={isOpen} type={animType}>
                            <div 
                                onClick={() => item.key !== 'layers' && toggle(item.key as any)}
                                className={`w-full aspect-square rounded-full bg-white/10 backdrop-blur-md flex flex-col items-center justify-center gap-1 cursor-pointer active:scale-95 transition-all
                                ${toggles[item.key as keyof typeof toggles] ? 'bg-blue-500/90 text-white' : 'text-white'}`}
                            >
                                <item.icon size={22} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </div>
                        </AnimatedItem>
                    ))}
                </div>

                {/* Bottom Handle */}
                <div className={`mt-auto w-full flex flex-col items-center justify-center pb-2 transition-opacity duration-500 ${isOpen ? 'opacity-50 delay-500' : 'opacity-0'}`}>
                    <div className="w-12 h-1 bg-gray-500 rounded-full mb-1"></div>
                </div>
            </motion.div>
        </div>
    );
};


export default ControlCenter;
