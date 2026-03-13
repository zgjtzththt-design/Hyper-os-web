
import React, { useState, useEffect, useRef } from 'react';
import { Lock, Camera, Palette, Type, Image as ImageIcon, Check, Fingerprint, Delete, Layout, Flashlight, Maximize, Bold, Droplets, ScanLine, Smartphone, Circle, ScanFace, Box, Layers, Sun, Activity, Aperture, Cpu, Sparkles, Zap, Waves, Cloud, Battery, Calendar, Flame, Phone, MousePointer2, AppWindow, Scaling, MoveHorizontal, MoveVertical, ArrowDownUp, Spline, Highlighter, Slash, Code, Baseline, Play, Video, Upload } from 'lucide-react';
import { LockScreenConfig, SecuritySettings, LockScreenLayout, FingerprintStyle, FingerprintIcon, LockScreenWidget, LockScreenShortcut, BatterySettings } from '../types';
import { CLOCK_FONTS, CLOCK_COLORS, WALLPAPERS, LIVE_WALLPAPERS } from '../constants';
import { playSound } from '../utils/SoundManager';

interface LockScreenProps {
    onUnlock: () => void;
    wallpaper: string;
    config: LockScreenConfig;
    onUpdateConfig?: (newConfig: LockScreenConfig) => void;
    onUpdateWallpaper?: (newUrl: string) => void;
    securitySettings?: SecuritySettings;
    showPasscode?: boolean;
    onPasscodeSuccess?: () => void;
    onCancelPasscode?: () => void;
    isScanningFingerprint?: boolean;
    isAOD?: boolean;
    onWake?: () => void;
    onSleep?: () => void;
    batterySettings?: BatterySettings;
}

const THEMES: { id: LockScreenLayout | string, name: string, icon: any }[] = [
    { id: 'classic', name: 'Classic', icon: Smartphone },
    { id: 'modern', name: 'Modern', icon: ScanLine },
    { id: 'sidebar', name: 'Sidebar', icon: Layout },
    { id: 'boxed', name: 'Boxed', icon: Box },
    { id: 'huge', name: 'Huge', icon: Maximize },
    { id: 'minimal', name: 'Minimal', icon: Type },
    { id: 'coloros', name: 'Fluid 16', icon: Layers },
    { id: 'vertical', name: 'Vertical', icon: ArrowDownUp },
    { id: 'sideways', name: 'Sideways', icon: Spline },
    { id: 'neon', name: 'Neon', icon: Zap },
    { id: 'glitch', name: 'Glitch', icon: Code },
    { id: 'outline', name: 'Outline', icon: Highlighter },
    { id: 'spread', name: 'Spread', icon: MoveHorizontal },
];

const WIDGETS: { id: LockScreenWidget, icon: any, label: string }[] = [
    { id: 'weather', icon: Cloud, label: '24°' },
    { id: 'battery', icon: Battery, label: '85%' },
    { id: 'calendar', icon: Calendar, label: 'Wed 12' },
    { id: 'fitness', icon: Flame, label: '350' },
];

const SHORTCUTS: { id: LockScreenShortcut, icon: any, label: string }[] = [
    { id: 'flashlight', icon: Flashlight, label: 'Flash' },
    { id: 'camera', icon: Camera, label: 'Cam' },
    { id: 'phone', icon: Phone, label: 'Tel' },
    { id: 'none', icon: Delete, label: 'Off' },
];

// Reusable Liquid Container Component
const LiquidContainer = ({ children, isLiquid }: { children?: React.ReactNode, isLiquid?: boolean }) => (
    <div className="relative">
        {isLiquid && (
            <div className="absolute inset-[-15px] bg-gradient-to-br from-white/5 to-transparent rounded-[40px] border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] backdrop-blur-sm z-[-1] opacity-50">
            </div>
        )}
        {children}
    </div>
);

const LockScreen: React.FC<LockScreenProps> = ({ 
    onUnlock, wallpaper, config, onUpdateConfig, onUpdateWallpaper,
    securitySettings, showPasscode, onPasscodeSuccess, onCancelPasscode, isScanningFingerprint,
    isAOD, onWake, onSleep, batterySettings
}) => {
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');
    const [isSliding, setIsSliding] = useState(false);
    const lastTap = useRef<number>(0);
    
    // Swipe / Drag Logic
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const startY = useRef<number | null>(null);
    
    // Passcode
    const [passcodeData, setPasscodeData] = useState('');
    const [passcodeError, setPasscodeError] = useState(false);
    
    // Customization
    const [isCustomizing, setIsCustomizing] = useState(false);
    const [activeTab, setActiveTab] = useState<'style' | 'font' | 'widgets' | 'wallpaper' | 'dimensions'>('style');
    const pressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    
    // Upload Refs
    const liveWallpaperInputRef = useRef<HTMLInputElement>(null);
    const imageWallpaperInputRef = useRef<HTMLInputElement>(null);

    const currentWallpaperObj = WALLPAPERS.find(w => w.url === wallpaper);
    const shouldHideUI = currentWallpaperObj?.hideTime && !isCustomizing;
    
    // Check if wallpaper is video (Supports .mp4 extension, Live Wallpaper presets, and local blob videos tagged with #video)
    const isVideoWallpaper = wallpaper.endsWith('.mp4') || wallpaper.endsWith('#video') || LIVE_WALLPAPERS.some(lw => lw.url === wallpaper);

    useEffect(() => {
        const update = () => {
            const d = new Date();
            setTime(d.getHours().toString().padStart(2, '0') + ":" + d.getMinutes().toString().padStart(2, '0'));
            
            // Format Date nicely
            const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
            setDate(d.toLocaleDateString('en-US', options));
        };
        update();
        const i = setInterval(update, 1000);
        return () => clearInterval(i);
    }, []);

    // --- Interaction Handlers ---
    const handlePasscodePress = (num: string) => {
        playSound('keyboard');
        if (passcodeData.length < 4) {
            const newCode = passcodeData + num;
            setPasscodeData(newCode);
            if (newCode.length === 4) {
                if (newCode === (securitySettings?.passcode || '0000')) {
                    onPasscodeSuccess?.();
                } else {
                    setPasscodeError(true);
                    setTimeout(() => { setPasscodeData(''); setPasscodeError(false); }, 500);
                }
            }
        }
    };

    // --- New Swipe Logic ---
    const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
        if (isCustomizing || showPasscode || isSliding || isAOD) return;
        
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        startY.current = clientY;
        setIsDragging(true);

        pressTimer.current = setTimeout(() => {
            setIsCustomizing(true);
            playSound('tap');
            setIsDragging(false); // Cancel drag if holding for customization
            setDragOffset(0);
        }, 800); // Hold to customize
    };

    const onTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
        if (!isDragging || startY.current === null) return;
        
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        const deltaY = clientY - startY.current;

        // If moved significantly, cancel the customization timer
        if (Math.abs(deltaY) > 10 && pressTimer.current) {
            clearTimeout(pressTimer.current);
        }

        // Only allow dragging upwards (negative delta)
        if (deltaY < 0) {
            setDragOffset(deltaY);
        }
    };

    const onTouchEnd = () => {
        if (pressTimer.current) clearTimeout(pressTimer.current);
        setIsDragging(false);
        startY.current = null;

        // Threshold to unlock (e.g., swipe up 150px)
        if (dragOffset < -150) {
            if (securitySettings?.enabled) {
                // If security enabled, reset position but trigger onUnlock which usually shows passcode or FaceID
                setDragOffset(0); 
                onUnlock(); 
            } else {
                // No security, slide away fully
                setIsSliding(true);
                setTimeout(onUnlock, 300);
            }
        } else {
            // Bounce back
            setDragOffset(0);
        }
    };

    const handleLiveWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && onUpdateWallpaper) {
            const url = URL.createObjectURL(file);
            // Append #video hash so we know to render it as a video tag even if it's a blob
            onUpdateWallpaper(url + "#video");
        }
    };

    const handleImageWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && onUpdateWallpaper) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    onUpdateWallpaper(reader.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    // --- Renderers ---

    const renderClock = () => {
        if (shouldHideUI) return null;

        const size = config.clockSize || 1;
        const width = config.clockScaleX || 1;
        const height = config.clockScaleY || 1;
        const layout = config.template || 'classic';
        const isLiquid = config.iosLiquidEffect;
        
        // --- LIQUID GLASS EFFECT LOGIC (Text Only) ---
        const liquidGradient = "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 48%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.5) 100%)";
        
        const baseStyle = { 
            fontFamily: config.clockFont, 
            fontWeight: config.clockWeight || 500,
            transform: `scale3d(${width}, ${height}, 1)`,
            transformOrigin: 'center top',
        };

        const liquidStyle = isLiquid ? {
            ...baseStyle,
            color: 'transparent',
            backgroundImage: liquidGradient,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) drop-shadow(0 0 2px rgba(255,255,255,0.3))',
            isolation: 'isolate' as 'isolate', 
        } : {
            ...baseStyle,
            color: config.clockColor,
            textShadow: layout === 'neon' ? `0 0 10px ${config.clockColor}, 0 0 20px ${config.clockColor}, 0 0 40px ${config.clockColor}` : '0 10px 30px rgba(0,0,0,0.3), 0 2px 5px rgba(0,0,0,0.2)',
        };

        let content = null;

        // --- NEW LAYOUTS ---
        if (layout === 'vertical') {
             content = (
                <div className="flex flex-col items-center mt-12 leading-[0.8]">
                    <span className="text-[160px] font-black tracking-tighter" style={{...liquidStyle, fontSize: `${160 * size}px`}}>{time.split(':')[0]}</span>
                    <span className="text-[160px] font-black tracking-tighter" style={{...liquidStyle, fontSize: `${160 * size}px`, opacity: 0.8}}>{time.split(':')[1]}</span>
                    {!config.hideDate && <p className="text-xl font-medium mt-6 uppercase tracking-widest">{date}</p>}
                </div>
            );
        } else if (layout === 'sideways') {
             content = (
                <div className="flex flex-col items-center justify-center h-[400px] mt-12 relative">
                    <h1 className="text-[120px] font-bold tracking-tight -rotate-90 absolute" style={{...liquidStyle, fontSize: `${120 * size}px`}}>{time}</h1>
                    {!config.hideDate && <p className="text-lg font-medium absolute bottom-0 left-0 -rotate-90 origin-bottom-left translate-x-12 translate-y-[-100px]">{date}</p>}
                </div>
            );
        } else if (layout === 'neon') {
             content = (
                <div className="flex flex-col items-center mt-16 animate-pulse">
                    <h1 className="text-[90px] font-light tracking-widest" style={{...liquidStyle, fontFamily: "'Monoton', cursive", fontSize: `${90 * size}px`}}>{time}</h1>
                    <div className="w-full h-1 bg-white/50 rounded-full shadow-[0_0_10px_white] mt-2"></div>
                    {!config.hideDate && <p className="text-xl font-bold mt-4 tracking-[0.5em] uppercase text-shadow-neon">{date}</p>}
                </div>
            );
        } else if (layout === 'glitch') {
             content = (
                <div className="flex flex-col items-center mt-16 relative">
                    <h1 className="text-[100px] font-black tracking-tight relative z-10" style={{...liquidStyle, fontSize: `${100 * size}px`, fontFamily: "'Rubik Glitch', system-ui"}}>{time}</h1>
                    <h1 className="text-[100px] font-black tracking-tight absolute top-0 left-1 z-0 opacity-70 text-red-500 mix-blend-screen animate-pulse" style={{fontFamily: "'Rubik Glitch', system-ui", fontSize: `${100 * size}px`}}>{time}</h1>
                    <h1 className="text-[100px] font-black tracking-tight absolute top-0 -left-1 z-0 opacity-70 text-blue-500 mix-blend-screen animate-pulse" style={{fontFamily: "'Rubik Glitch', system-ui", fontSize: `${100 * size}px`, animationDelay: '0.1s'}}>{time}</h1>
                    {!config.hideDate && <p className="text-lg font-mono mt-2 bg-white text-black px-2">{date}</p>}
                </div>
            );
        } else if (layout === 'outline') {
             content = (
                <div className="flex flex-col items-center mt-12">
                    <h1 className="text-[110px] font-black tracking-tight" 
                        style={{
                            ...baseStyle, 
                            fontSize: `${110 * size}px`,
                            color: 'transparent',
                            WebkitTextStroke: `3px ${config.clockColor}`,
                        }}
                    >
                        {time}
                    </h1>
                    {!config.hideDate && <p className="text-xl font-bold mt-2 tracking-wide" style={{color: config.clockColor}}>{date}</p>}
                </div>
            );
        } else if (layout === 'spread') {
             content = (
                <div className="flex flex-col items-center mt-20">
                    <h1 className="text-[70px] font-light tracking-[0.3em] ml-6" style={{...liquidStyle, fontSize: `${70 * size}px`}}>{time}</h1>
                    {!config.hideDate && <p className="text-sm font-light mt-4 tracking-[0.5em] uppercase">{date}</p>}
                </div>
            );
        } else if (layout === 'classic') {
            content = (
                <div className="flex flex-col items-center mt-12 animate-in slide-in-from-top-10 duration-700">
                    {!config.hideDate && <p className="text-lg font-bold uppercase tracking-widest mb-1 opacity-90 drop-shadow-md">{date}</p>}
                    <LiquidContainer isLiquid={false}> 
                        <h1 className="text-[100px] leading-none tracking-tight" style={{...liquidStyle, fontSize: `${100 * size}px`}}>
                            {time}
                        </h1>
                    </LiquidContainer>
                </div>
            );
        } else if (layout === 'modern') {
            content = (
                <div className="flex flex-col items-center mt-8 animate-in slide-in-from-top-10 duration-700">
                    <div className="relative flex flex-col items-center">
                        <span className="text-[140px] font-bold leading-[0.85] tracking-tighter" style={{...liquidStyle, fontSize: `${140 * size}px`}}>
                            {time.split(':')[0]}
                        </span>
                        <span className="text-[140px] font-bold leading-[0.85] tracking-tighter opacity-90" style={{...liquidStyle, fontSize: `${140 * size}px`}}>
                            {time.split(':')[1]}
                        </span>
                    </div>
                    {!config.hideDate && <p className="text-xl font-medium mt-4 opacity-90 drop-shadow-md">{date}</p>}
                </div>
            );
        } else if (layout === 'coloros') {
             content = (
                <div className="flex flex-col items-start px-8 mt-16 w-full animate-in slide-in-from-left-10 duration-700">
                    <h1 className={`text-[85px] leading-none font-black tracking-tighter drop-shadow-xl`} 
                        style={{ ...liquidStyle, fontSize: `${85 * size}px`, fontFamily: "'Inter', sans-serif" }}>
                        {time}
                    </h1>
                    <div className="h-1 w-16 bg-white/80 rounded-full my-4 shadow-lg"></div>
                    {!config.hideDate && <p className="text-2xl font-serif italic text-white/90 drop-shadow-md">{date}</p>}
                </div>
            );
        } else {
            // Default Fallback
             content = (
                <div className="flex flex-col items-center mt-12 animate-in zoom-in-95 duration-700">
                    <h1 className="text-8xl tracking-tight" style={{...liquidStyle, fontSize: `${6 * size}rem`}}>{time}</h1>
                    {!config.hideDate && <p className="text-xl font-medium mt-2 drop-shadow-md opacity-90">{date}</p>}
                </div>
            );
        }

        return (
            <div className="flex flex-col items-center w-full">
                {content}
                
                {/* Widgets */}
                <div className="flex gap-6 mt-6">
                    {(config.widgets || []).map(w => {
                        const widget = WIDGETS.find(x => x.id === w);
                        const WidgetIcon = widget?.icon || Circle;
                        let label = widget?.label || '--';
                        
                        if (w === 'battery' && batterySettings) {
                            label = `${batterySettings.level}%`;
                        } else if (w === 'calendar') {
                            const d = new Date();
                            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                            label = `${days[d.getDay()]} ${d.getDate()}`;
                        }

                        return (
                            <div key={w} className="flex flex-col items-center gap-1 text-white/80 drop-shadow-md">
                                <WidgetIcon size={20} />
                                <span className="text-[10px] font-bold">{label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    // --- Passcode Screen ---
    if (showPasscode) {
        return (
            <div className="absolute inset-0 z-[160] bg-black/60 backdrop-blur-3xl flex flex-col items-center pt-24 text-white animate-in slide-in-from-bottom duration-300">
                <div className="mb-8 flex flex-col items-center gap-4">
                    <span className="text-sm font-bold tracking-wider">ENTER PASSCODE</span>
                    <div className={`flex gap-6 transition-all duration-200 ${passcodeError ? 'animate-pulse text-red-500 translate-x-[-5px]' : ''}`}>
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className={`w-3.5 h-3.5 rounded-full border border-white/50 ${i < passcodeData.length ? 'bg-white' : 'bg-transparent'}`} />
                        ))}
                    </div>
                </div>
                
                <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <button key={num} onClick={() => handlePasscodePress(num.toString())} className="w-20 h-20 rounded-full bg-white/10 active:bg-white/30 flex flex-col items-center justify-center transition-colors backdrop-blur-md border border-white/5 shadow-lg">
                            <span className="text-3xl font-normal">{num}</span>
                        </button>
                    ))}
                    <div className="w-20 h-20"></div>
                    <button onClick={() => handlePasscodePress('0')} className="w-20 h-20 rounded-full bg-white/10 active:bg-white/30 flex flex-col items-center justify-center transition-colors backdrop-blur-md border border-white/5 shadow-lg"><span className="text-3xl font-normal">0</span></button>
                    <button onClick={() => setPasscodeData(prev => prev.slice(0, -1))} className="w-20 h-20 flex items-center justify-center active:opacity-50 text-white/80 font-bold text-xs">DELETE</button>
                </div>
                
                <button onClick={onCancelPasscode} className="mt-12 text-sm font-bold opacity-70 hover:opacity-100 transition-opacity">Cancel</button>
            </div>
        );
    }

    // Dynamic styles for the content container based on drag logic
    const dragProgress = Math.min(Math.abs(dragOffset) / 300, 1); // 0 to 1 based on 300px drag
    const baseScale = isAOD ? 0.85 : 1;
    const baseOpacity = isAOD ? 0.8 : 1;
    const contentStyle = {
        transform: `translate3d(0, ${Math.abs(dragOffset) * 0.2}px, 0) scale3d(${baseScale - dragProgress * 0.3}, ${baseScale - dragProgress * 0.3}, 1) rotate(0.001deg)`, // Sink back and shrink
        opacity: baseOpacity - dragProgress * 1.5, // Fade out faster than move
        transition: isDragging ? 'none' : 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)', // Match AOD transition
        WebkitBackfaceVisibility: 'hidden',
        backfaceVisibility: 'hidden',
        WebkitTransformStyle: 'preserve-3d',
        transformStyle: 'preserve-3d',
        WebkitFontSmoothing: 'antialiased',
        willChange: 'transform, opacity'
    };

    return (
        <div 
            className={`absolute inset-0 z-[160] overflow-hidden bg-black text-white select-none transition-all duration-500
                ${isCustomizing ? 'p-6' : ''}
            `}
            style={{
                transform: isSliding ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
                opacity: isSliding ? 0.5 : 1,
                willChange: 'transform, opacity'
            }}
            onMouseDown={onTouchStart}
            onMouseUp={onTouchEnd}
            onMouseMove={onTouchMove}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchMove={onTouchMove}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
                const now = Date.now();
                if (isAOD) {
                    if (onWake) onWake();
                    lastTap.current = 0; // Reset lastTap to prevent immediate sleep
                } else {
                    if (now - lastTap.current < 300) {
                        // Double tap detected
                        if (onSleep) onSleep();
                    }
                    lastTap.current = now;
                }
            }}
        >
            {/* Background Layer with Zoom/Blur Effect */}
            <div 
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] bg-cover bg-center
                    ${isCustomizing ? 'scale-[0.85] rounded-[3rem] shadow-[0_0_0_2px_rgba(255,255,255,0.2)] overflow-hidden' : 'scale-100'}
                `}
                style={{ 
                    backgroundImage: !isVideoWallpaper ? `url(${wallpaper})` : undefined,
                    filter: isAOD ? 'brightness(0.4)' : 'brightness(1)',
                    transform: isSliding ? 'translate3d(0, 100%, 0) scale(1)' : (isAOD ? 'scale(1.2)' : 'scale(1)'),
                    opacity: isSliding ? 0 : 1,
                }}
            >
                {isVideoWallpaper && (
                    <video 
                        src={wallpaper} 
                        className="w-full h-full object-cover absolute inset-0"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                    />
                )}
                
                {/* Cinematic Gradient at Bottom for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none"></div>
                {config.glassEffect && <div className="absolute inset-0 backdrop-blur-md bg-black/10"></div>}
            </div>

            {/* Content Layer (Scales and Fades on Drag) */}
            <div 
                className={`relative w-full h-full flex flex-col items-center justify-between z-10 ${isCustomizing ? 'scale-[0.85] pt-12 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]' : 'pt-16 pb-10 px-8'}`}
                style={isCustomizing ? {} : contentStyle}
            >
                
                {/* Clock Area */}
                <div className={`${isCustomizing ? 'border-2 border-dashed border-white/30 rounded-3xl p-4 bg-black/20 backdrop-blur-sm w-full max-w-sm' : 'w-full'}`}>
                    {renderClock()}
                </div>

                {/* Bottom Shortcuts / Controls */}
                {!isCustomizing && !isAOD && (
                    <div className="w-full flex justify-between items-end animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        {/* Left Shortcut */}
                        <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-xl border border-white/10 flex items-center justify-center cursor-pointer active:bg-white/20 transition-colors shadow-lg">
                            <Flashlight size={20} className="text-white" />
                        </div>

                        {/* Swipe Hint */}
                        {!securitySettings?.biometricsEnabled && (
                            <div className="flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                                <span className="text-xs font-bold tracking-wider drop-shadow-md">SWIPE UP TO OPEN</span>
                                <div className="w-32 h-1.5 bg-white rounded-full shadow-lg"></div>
                            </div>
                        )}

                        {/* Right Shortcut */}
                        <div className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-xl border border-white/10 flex items-center justify-center cursor-pointer active:bg-white/20 transition-colors shadow-lg">
                            <Camera size={20} className="text-white" />
                        </div>
                    </div>
                )}
            </div>

            {/* Customization Sheet */}
            {isCustomizing && (
                <div className="absolute inset-0 z-50 flex flex-col justify-end pointer-events-none">
                    <div className="bg-[#1c1c1e] w-full rounded-t-[35px] p-6 pb-10 pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.6)] animate-in slide-in-from-bottom duration-300 border-t border-white/10 max-h-[60%] flex flex-col">
                        <div className="flex justify-between items-center mb-6 shrink-0">
                            <span className="text-sm font-bold text-gray-400">Lock Screen</span>
                            <button onClick={() => setIsCustomizing(false)} className="bg-white text-black px-5 py-1.5 rounded-full text-xs font-bold shadow-lg active:scale-95">Done</button>
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar shrink-0">
                            <button onClick={() => setActiveTab('style')} className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors whitespace-nowrap ${activeTab === 'style' ? 'bg-white text-black border-white' : 'border-white/20 text-white'}`}>Layout</button>
                            <button onClick={() => setActiveTab('font')} className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors whitespace-nowrap ${activeTab === 'font' ? 'bg-white text-black border-white' : 'border-white/20 text-white'}`}>Fonts</button>
                            <button onClick={() => setActiveTab('dimensions')} className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors whitespace-nowrap ${activeTab === 'dimensions' ? 'bg-white text-black border-white' : 'border-white/20 text-white'}`}>Adjust</button>
                            <button onClick={() => setActiveTab('wallpaper')} className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors whitespace-nowrap ${activeTab === 'wallpaper' ? 'bg-white text-black border-white' : 'border-white/20 text-white'}`}>Wallpaper</button>
                            <button onClick={() => setActiveTab('widgets')} className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors whitespace-nowrap ${activeTab === 'widgets' ? 'bg-white text-black border-white' : 'border-white/20 text-white'}`}>Widgets</button>
                        </div>

                        <div className="flex-1 overflow-y-auto no-scrollbar pt-2">
                            {activeTab === 'style' && (
                                <div className="grid grid-cols-4 gap-3">
                                    {THEMES.map(theme => (
                                        <div key={theme.id} onClick={() => onUpdateConfig?.({...config, template: theme.id as LockScreenLayout})} className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center gap-2 cursor-pointer ${config.template === theme.id ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'}`}>
                                            <theme.icon size={20} className={config.template === theme.id ? 'text-blue-500' : 'text-gray-400'} />
                                            <span className="text-[9px] font-bold text-gray-400 truncate w-full text-center px-1">{theme.name}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'font' && (
                                <div className="grid grid-cols-3 gap-3 pb-8">
                                    {CLOCK_FONTS.map(font => (
                                        <button 
                                            key={font.id} 
                                            onClick={() => onUpdateConfig?.({...config, clockFont: font.family})}
                                            className={`h-12 rounded-lg border-2 text-xl flex items-center justify-center transition-all ${config.clockFont === font.family ? 'border-blue-500 bg-blue-500/20 text-white' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}
                                            style={{ fontFamily: font.family }}
                                        >
                                            12:30
                                        </button>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'dimensions' && (
                                <div className="flex flex-col gap-4">
                                    {/* Hide Date Toggle */}
                                    <div 
                                        onClick={() => onUpdateConfig?.({...config, hideDate: !config.hideDate})}
                                        className={`flex items-center justify-between p-4 rounded-xl border border-white/10 cursor-pointer ${config.hideDate ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Calendar size={24} className={config.hideDate ? 'text-blue-400' : 'text-gray-400'} />
                                            <span className="text-sm font-bold text-white">Hide Date</span>
                                        </div>
                                        <div className={`w-10 h-6 rounded-full p-1 transition-colors ${config.hideDate ? 'bg-blue-500' : 'bg-gray-600'}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${config.hideDate ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                        </div>
                                    </div>

                                    {/* Glass iOS 26 Toggle */}
                                    <div 
                                        onClick={() => onUpdateConfig?.({...config, iosLiquidEffect: !config.iosLiquidEffect})}
                                        className={`flex items-center justify-between p-4 rounded-xl border border-white/10 cursor-pointer ${config.iosLiquidEffect ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Droplets size={24} className={config.iosLiquidEffect ? 'text-blue-400' : 'text-gray-400'} />
                                            <span className="text-sm font-bold text-white">Liquid Font (Text Only)</span>
                                        </div>
                                        <div className={`w-10 h-6 rounded-full p-1 transition-colors ${config.iosLiquidEffect ? 'bg-blue-500' : 'bg-gray-600'}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${config.iosLiquidEffect ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                        </div>
                                    </div>

                                    {/* Size Sliders */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-xs text-gray-400 font-bold flex gap-1"><MoveHorizontal size={14}/> Width</span>
                                                <span className="text-xs font-mono text-white">{Math.round((config.clockScaleX || 1) * 100)}%</span>
                                            </div>
                                            <input 
                                                type="range" min="0.5" max="1.5" step="0.05" 
                                                value={config.clockScaleX || 1} 
                                                onChange={(e) => onUpdateConfig?.({...config, clockScaleX: parseFloat(e.target.value)})}
                                                className="w-full h-1.5 bg-gray-600 rounded-full appearance-none accent-white"
                                            />
                                        </div>
                                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-xs text-gray-400 font-bold flex gap-1"><MoveVertical size={14}/> Height</span>
                                                <span className="text-xs font-mono text-white">{Math.round((config.clockScaleY || 1) * 100)}%</span>
                                            </div>
                                            <input 
                                                type="range" min="0.5" max="1.5" step="0.05" 
                                                value={config.clockScaleY || 1} 
                                                onChange={(e) => onUpdateConfig?.({...config, clockScaleY: parseFloat(e.target.value)})}
                                                className="w-full h-1.5 bg-gray-600 rounded-full appearance-none accent-white"
                                            />
                                        </div>
                                    </div>

                                    {/* Color Picker */}
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                        <span className="text-xs text-gray-400 font-bold mb-3 block">Color</span>
                                        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                                            {CLOCK_COLORS.map(c => (
                                                <button 
                                                    key={c.id}
                                                    onClick={() => onUpdateConfig?.({...config, clockColor: c.value})}
                                                    className={`w-8 h-8 rounded-full border-2 shrink-0 ${config.clockColor === c.value ? 'border-white scale-110' : 'border-transparent'}`}
                                                    style={{ backgroundColor: c.value }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {activeTab === 'wallpaper' && (
                                <div>
                                    <div className="grid grid-cols-3 gap-3 mb-6">
                                        {WALLPAPERS.map(wp => (
                                            <div key={wp.id} onClick={() => onUpdateWallpaper?.(wp.url)} className={`aspect-[2/3] rounded-lg overflow-hidden border-2 relative ${wallpaper === wp.url ? 'border-blue-500' : 'border-transparent'}`}>
                                                <img src={wp.thumb} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <div className="flex items-center justify-between gap-2 mb-3 px-1">
                                        <div className="flex items-center gap-2">
                                            <Play size={16} className="text-blue-400" />
                                            <span className="text-xs font-bold text-gray-300 uppercase">Live Wallpapers</span>
                                        </div>
                                        
                                        <div className="flex gap-2">
                                            {/* Image Upload Button */}
                                            <button 
                                                onClick={() => imageWallpaperInputRef.current?.click()}
                                                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[10px] px-3 py-1.5 rounded-full border border-white/10 transition-colors"
                                            >
                                                <ImageIcon size={12} />
                                                Image
                                            </button>
                                            <input 
                                                type="file" 
                                                ref={imageWallpaperInputRef} 
                                                accept="image/*" 
                                                className="hidden" 
                                                onChange={handleImageWallpaperUpload} 
                                            />

                                            {/* Local Video Upload Button */}
                                            <button 
                                                onClick={() => liveWallpaperInputRef.current?.click()}
                                                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[10px] px-3 py-1.5 rounded-full border border-white/10 transition-colors"
                                            >
                                                <Upload size={12} />
                                                Video
                                            </button>
                                            <input 
                                                type="file" 
                                                ref={liveWallpaperInputRef} 
                                                accept="video/*" 
                                                className="hidden" 
                                                onChange={handleLiveWallpaperUpload} 
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-3 gap-3">
                                        {LIVE_WALLPAPERS.map(wp => (
                                            <div key={wp.id} onClick={() => onUpdateWallpaper?.(wp.url)} className={`aspect-[2/3] rounded-lg overflow-hidden border-2 relative cursor-pointer group ${wallpaper === wp.url ? 'border-blue-500' : 'border-transparent'}`}>
                                                <img src={wp.thumb} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors flex items-center justify-center">
                                                    <div className="bg-black/50 p-1.5 rounded-full backdrop-blur-md">
                                                        <Play size={12} fill="white" className="text-white" />
                                                    </div>
                                                </div>
                                                <div className="absolute bottom-0 left-0 right-0 p-1 bg-black/60 backdrop-blur-sm">
                                                    <span className="text-[8px] text-white block text-center font-bold">{wp.name}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'widgets' && (
                                <div className="grid grid-cols-4 gap-3">
                                    {WIDGETS.map(w => {
                                        const isActive = (config.widgets || []).includes(w.id);
                                        return (
                                            <div key={w.id} 
                                                onClick={() => {
                                                    const current = config.widgets || [];
                                                    const newW = isActive ? current.filter(id => id !== w.id) : [...current, w.id].slice(0, 4);
                                                    onUpdateConfig?.({...config, widgets: newW});
                                                }}
                                                className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center gap-1 cursor-pointer ${isActive ? 'border-blue-500 bg-blue-500/10' : 'border-white/10'}`}
                                            >
                                                <w.icon size={20} />
                                                <span className="text-[9px] font-bold">{w.label}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LockScreen;
