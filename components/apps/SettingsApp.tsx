
// ... keep imports same ...
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Wifi, Bluetooth, Battery, Info, Image as ImageIcon, ChevronRight, LayoutGrid, Zap, Lock, Check, Smartphone, HardDrive, Cpu, Hash, Activity, Bell, Phone, SlidersHorizontal, Signal, Globe, Home, LayoutTemplate, Sparkles, Move, MemoryStick, Type, Maximize, Upload, Trash2, Aperture, Search, User, Moon, Fingerprint, Shield, Music, Waves, Circle, ScanFace, Volume2, ArrowRight, Box, Sun, Droplets, Contrast, RotateCw, Scaling, Layers, RefreshCw, Timer, LayoutPanelLeft, Navigation, Code, Spline, Gauge, MousePointer2, KeyRound, Star, X } from 'lucide-react';
import { WALLPAPERS, ANIMATION_PRESETS, HOME_ANIMATION_PRESETS, CLOCK_FONTS, LANGUAGES, TRANSLATIONS, DEVICE_COLORS } from '../../constants';
import { SettingsAppProps, LanguageCode, DeviceColor, WallpaperSettings, AnimationSettings } from '../../types';
import { playSound } from '../../utils/SoundManager';

// --- Reusable Components ---

const SettingsSection = ({ title, children, isDark }: { title?: string, children?: React.ReactNode, isDark: boolean }) => (
    <div className="mb-5">
        {title && <div className={`px-8 mb-2 text-[13px] font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} ml-1`}>{title}</div>}
        <div className={`mx-4 rounded-[20px] overflow-hidden ${isDark ? 'bg-[#1c1c1e]' : 'bg-white'} shadow-sm`}>
            {children}
        </div>
    </div>
);

const SettingsRow = ({ icon: Icon, color, label, value, onClick, hasArrow = true, toggle, isLast, isDestructive, subLabel, isDark }: any) => (
    <div 
        onClick={() => {
            if (toggle !== undefined) playSound('toggle');
            else playSound('tap');
            onClick && onClick();
        }} 
        className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${!isLast ? (isDark ? 'border-b border-white/5' : 'border-b border-gray-100') : ''} ${isDark ? 'active:bg-[#2c2c2e]' : 'active:bg-gray-50'}`}
    >
        <div className="flex items-center gap-4">
            {Icon && (
                <div className={`w-10 h-10 rounded-[12px] flex items-center justify-center text-white shadow-sm shrink-0 ${color || 'bg-blue-500'}`}>
                    <Icon size={20} />
                </div>
            )}
            <div className="flex flex-col">
                <span className={`text-[16px] font-medium ${isDestructive ? 'text-red-500' : (isDark ? 'text-white' : 'text-gray-900')}`}>{label}</span>
                {subLabel && <span className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{subLabel}</span>}
            </div>
        </div>
        
        <div className="flex items-center gap-3">
            {toggle !== undefined ? (
                <div className={`w-[50px] h-[30px] rounded-full p-[2px] transition-colors duration-300 relative ${toggle ? 'bg-blue-500' : (isDark ? 'bg-gray-600' : 'bg-gray-300')}`}>
                    <div className={`w-[26px] h-[26px] bg-white rounded-full shadow-sm transition-transform duration-300 ${toggle ? 'translate-x-[20px] rtl:-translate-x-[20px]' : 'translate-x-0'}`}></div>
                </div>
            ) : (
                <>
                    {value && <span className={`text-[14px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{value}</span>}
                    {hasArrow && <ChevronRight size={18} className={`rtl:rotate-180 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />}
                </>
            )}
        </div>
    </div>
);

const RangeControl = ({ label, icon: Icon, value, min, max, step, onChange, format, isDark }: any) => (
    <div className={`p-4 border-b last:border-0 ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
        <div className="flex justify-between items-center mb-3">
            <div className={`flex items-center gap-3 font-medium text-[15px] ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Icon size={16} />
                </div>
                {label}
            </div>
            <span className={`text-xs font-mono ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>{format ? format(value) : value}</span>
        </div>
        <input 
            type="range" 
            min={min} 
            max={max} 
            step={step} 
            value={value} 
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className={`w-full h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}
        />
    </div>
);

const Header = ({ title, onBack, isDark }: { title: string, onBack: () => void, isDark: boolean }) => (
    <div className={`pt-12 pb-4 px-4 sticky top-0 z-30 backdrop-blur-xl flex items-center gap-4 transition-colors duration-300 ${isDark ? 'bg-black/80 text-white' : 'bg-[#f6f6f6]/90 text-gray-900'}`}>
        <button onClick={onBack} className={`w-10 h-10 flex items-center justify-center rounded-full shrink-0 transition-colors ${isDark ? 'hover:bg-white/10 active:bg-white/20 text-white' : 'hover:bg-gray-200/50 active:bg-gray-300/50 text-gray-800'}`}>
            <ChevronLeft size={28} className="rtl:rotate-180" />
        </button>
        <h1 className={`font-medium text-xl truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h1>
    </div>
);

// --- Simplified Android 16 Easter Egg Component ---
const Android16EasterEgg = ({ onClose }: { onClose: () => void }) => {
    const [clickCount, setClickCount] = useState(0);
    
    const themes = [
        { bg: 'bg-[#C8E6C9]', text: 'text-[#1B5E20]', circle: 'bg-[#A5D6A7]' }, // Green
        { bg: 'bg-[#FFCCBC]', text: 'text-[#BF360C]', circle: 'bg-[#FFAB91]' }, // Deep Orange
        { bg: 'bg-[#BBDEFB]', text: 'text-[#0D47A1]', circle: 'bg-[#90CAF9]' }, // Blue
        { bg: 'bg-[#E1BEE7]', text: 'text-[#4A148C]', circle: 'bg-[#CE93D8]' }, // Purple
        { bg: 'bg-[#CFD8DC]', text: 'text-[#263238]', circle: 'bg-[#B0BEC5]' }, // Blue Grey
    ];
    
    const currentTheme = themes[clickCount % themes.length];

    return (
        <div 
            className={`fixed inset-0 z-[300] flex flex-col items-center justify-center transition-colors duration-500 ease-in-out ${currentTheme.bg}`}
            onClick={() => {
                setClickCount(prev => prev + 1);
                playSound('tap');
            }}
        >
            <div 
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className={`absolute top-12 left-6 px-4 py-2 rounded-full font-bold text-xs cursor-pointer backdrop-blur-md border border-black/5 ${currentTheme.text} bg-white/20 hover:bg-white/30 transition-all`}
            >
                EXIT
            </div>

            {/* Main Circle */}
            <div className={`w-72 h-72 rounded-full ${currentTheme.circle} flex items-center justify-center shadow-2xl transition-all duration-500 active:scale-95`}>
                <div className={`text-[140px] font-black tracking-tighter leading-none ${currentTheme.text} font-['Inter'] drop-shadow-sm`}>
                    16
                </div>
            </div>

            <div className={`mt-12 text-lg font-bold tracking-[0.3em] opacity-60 ${currentTheme.text}`}>
                ANDROID
            </div>
        </div>
    );
};

// --- Extracted Component for Developer Animations to avoid hook errors ---
const DeveloperAnimationsPage = ({ 
    animationSettings, 
    setAnimationSettings, 
    homeAnimationSettings, 
    setHomeAnimationSettings, 
    darkMode, 
    onBack 
}: any) => {
    // Helper for Bezier parsing
    const parseBezier = (bezierString: string) => {
        const match = bezierString.match(/cubic-bezier\(([\d\.-]+),\s*([\d\.-]+),\s*([\d\.-]+),\s*([\d\.-]+)\)/);
        if (match) {
            return [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]), parseFloat(match[4])];
        }
        return [0.25, 0.1, 0.25, 1]; // Default
    };

    const [bz, setBz] = useState(parseBezier(animationSettings.bezier));

    const updateBezier = (index: number, val: number) => {
        const newBz = [...bz];
        newBz[index] = val;
        setBz(newBz);
        setAnimationSettings({ ...animationSettings, bezier: `cubic-bezier(${newBz[0]}, ${newBz[1]}, ${newBz[2]}, ${newBz[3]})` });
    };

    const updateHomeAnim = (key: keyof typeof homeAnimationSettings, val: any) => {
        setHomeAnimationSettings({ ...homeAnimationSettings, [key]: val });
    };

    const bgClass = darkMode ? 'bg-black text-white' : 'bg-[#f2f2f7] text-black';

    return (
        <div className={`h-full overflow-y-auto ${bgClass}`}>
            <Header title="خيارات المطورين" onBack={onBack} isDark={darkMode} />
            
            <div className="p-4">
                <div className="bg-[#1c1c1e] border border-white/10 p-4 rounded-2xl mb-6 font-mono text-[10px] text-green-400 overflow-hidden relative">
                    <div className="absolute top-2 right-2 text-gray-600"><Code size={14}/></div>
                    <p>duration: {animationSettings.duration}s</p>
                    <p>bezier: {animationSettings.bezier}</p>
                    <p>stagger: {homeAnimationSettings.staggerDelay}ms</p>
                </div>

                <SettingsSection title="السلاسة البرمجية (Programmatic Smoothness)" isDark={darkMode}>
                    <RangeControl 
                        label="مستوى السلاسة (Smoothness Level)" 
                        icon={Gauge} 
                        value={animationSettings.smoothnessLevel || 50} 
                        min={0} max={100} step={1} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, smoothnessLevel: v })} 
                        format={(v: number) => `${v}%`}
                        isDark={darkMode}
                    />
                    <div className="px-4 pb-4">
                        <p className={`text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'} text-center`}>
                            يتحكم هذا الخيار في دقة المعالجة البرمجية وسلاسة تتابع الإطارات.
                        </p>
                    </div>
                </SettingsSection>

                <SettingsSection title="مراحل الحركة (Animation Stages)" isDark={darkMode}>
                    <div className="p-4 space-y-4">
                        <div className="text-xs text-gray-500 mb-2">تخصيص مراحل حركة النافذة (Initial, Middle, Final)</div>
                        
                        {/* Initial Stage */}
                        <div className="space-y-2">
                            <RangeControl 
                                label="1. البداية (Initial Scale)" 
                                icon={Maximize} 
                                value={animationSettings.appLaunchScale || 0.8} 
                                min={0.5} max={1.2} step={0.05} 
                                onChange={(v: number) => setAnimationSettings({ ...animationSettings, appLaunchScale: v })} 
                                isDark={darkMode}
                            />
                            <RangeControl 
                                label="1. حواف البداية (Initial Radius)" 
                                icon={Box} 
                                value={animationSettings.initialBorderRadius ?? 12} 
                                min={0} max={100} step={1} 
                                onChange={(v: number) => setAnimationSettings({ ...animationSettings, initialBorderRadius: v })} 
                                format={(v: number) => `${v}px`}
                                isDark={darkMode}
                            />
                        </div>

                        {/* Middle Stage (Physics) */}
                        <div className="space-y-2">
                            <RangeControl 
                                label="2. الوسط (Spring Tension)" 
                                icon={Activity} 
                                value={animationSettings.springStiffness || 300} 
                                min={100} max={600} step={10} 
                                onChange={(v: number) => setAnimationSettings({ ...animationSettings, springStiffness: v })} 
                                isDark={darkMode}
                            />
                            <RangeControl 
                                label="2. حواف الوسط (Main Radius)" 
                                icon={Box} 
                                value={animationSettings.mainBorderRadius ?? animationSettings.windowBorderRadius ?? 48} 
                                min={0} max={100} step={1} 
                                onChange={(v: number) => setAnimationSettings({ ...animationSettings, mainBorderRadius: v })} 
                                format={(v: number) => `${v}px`}
                                isDark={darkMode}
                            />
                        </div>
                        <RangeControl 
                            label="2. الوسط (Spring Friction)" 
                            icon={Waves} 
                            value={animationSettings.springDamping || 30} 
                            min={10} max={100} step={5} 
                            onChange={(v: number) => setAnimationSettings({ ...animationSettings, springDamping: v })} 
                            isDark={darkMode}
                        />

                        {/* Final Stage */}
                        <RangeControl 
                            label="3. النهاية (Close Scale)" 
                            icon={Maximize} 
                            value={animationSettings.appCloseScale || 0.8} 
                            min={0.5} max={1.2} step={0.05} 
                            onChange={(v: number) => setAnimationSettings({ ...animationSettings, appCloseScale: v })} 
                            isDark={darkMode}
                        />
                    </div>
                </SettingsSection>

                <SettingsSection title="منحنى الحركة (Bezier Curve Control)" isDark={darkMode}>
                    <div className="p-4 flex justify-center border-b border-white/10">
                        {/* Simple visualizer */}
                        <div className="w-full h-32 bg-gray-800 rounded-lg relative overflow-hidden border border-gray-700">
                            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path 
                                    d={`M0,100 C${bz[0]*100},${100 - bz[1]*100} ${bz[2]*100},${100 - bz[3]*100} 100,0`} 
                                    fill="none" 
                                    stroke="#a855f7" 
                                    strokeWidth="3"
                                />
                                <line x1="0" y1="100" x2={bz[0]*100} y2={100 - bz[1]*100} stroke="gray" strokeDasharray="4" />
                                <circle cx={bz[0]*100} cy={100 - bz[1]*100} r="3" fill="#3b82f6" />
                                <line x1="100" y1="0" x2={bz[2]*100} y2={100 - bz[3]*100} stroke="gray" strokeDasharray="4" />
                                <circle cx={bz[2]*100} cy={100 - bz[3]*100} r="3" fill="#ef4444" />
                            </svg>
                        </div>
                    </div>
                    <RangeControl label="X1 (Time Start)" icon={Spline} value={bz[0]} min={0} max={1} step={0.05} onChange={(v: number) => updateBezier(0, v)} isDark={darkMode} />
                    <RangeControl label="Y1 (Progression Start)" icon={Activity} value={bz[1]} min={-0.5} max={1.5} step={0.05} onChange={(v: number) => updateBezier(1, v)} isDark={darkMode} />
                    <RangeControl label="X2 (Time End)" icon={Spline} value={bz[2]} min={0} max={1} step={0.05} onChange={(v: number) => updateBezier(2, v)} isDark={darkMode} />
                    <RangeControl label="Y2 (Progression End)" icon={Activity} value={bz[3]} min={-0.5} max={1.5} step={0.05} onChange={(v: number) => updateBezier(3, v)} isDark={darkMode} />
                </SettingsSection>

                <SettingsSection title="حركة الشاشة الرئيسية (Home Screen Physics)" isDark={darkMode}>
                    <RangeControl 
                        label="تتابع الأيقونات (Stagger Delay)" 
                        icon={Layers} 
                        value={homeAnimationSettings.staggerDelay} 
                        min={0} max={100} step={5} 
                        onChange={(v: number) => updateHomeAnim('staggerDelay', v)} 
                        format={(v: number) => `${v}ms`} 
                        isDark={darkMode} 
                    />
                    <RangeControl 
                        label="مسافة الدخول (Translate Y)" 
                        icon={Move} 
                        value={homeAnimationSettings.translateY} 
                        min={0} max={200} step={10} 
                        onChange={(v: number) => updateHomeAnim('translateY', v)} 
                        format={(v: number) => `${v}px`} 
                        isDark={darkMode} 
                    />
                    <RangeControl 
                        label="تصغير الأيقونات (Scale In)" 
                        icon={Scaling} 
                        value={homeAnimationSettings.scaleIn !== undefined ? homeAnimationSettings.scaleIn : 0.8} 
                        min={0} max={1.5} step={0.1} 
                        onChange={(v: number) => updateHomeAnim('scaleIn', v)} 
                        isDark={darkMode} 
                    />
                    <SettingsRow 
                        label="تفعيل الضبابية (Motion Blur)" 
                        icon={Droplets} 
                        toggle={homeAnimationSettings.blurEnabled ?? true} 
                        onClick={() => updateHomeAnim('blurEnabled', !(homeAnimationSettings.blurEnabled ?? true))} 
                        isLast
                        isDark={darkMode} 
                    />
                </SettingsSection>

                <SettingsSection title="فيزياء الحركة المتقدمة (Advanced Physics)" isDark={darkMode}>
                    <RangeControl 
                        label="صلابة النابض (Spring Stiffness)" 
                        icon={Activity} 
                        value={animationSettings.springStiffness || 300} 
                        min={100} max={600} step={10} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, springStiffness: v })} 
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="خميد النابض (Spring Damping)" 
                        icon={Waves} 
                        value={animationSettings.springDamping || 30} 
                        min={10} max={100} step={5} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, springDamping: v })} 
                        isDark={darkMode}
                    />
                    <SettingsRow 
                        label="ارتداد شريط التطبيقات (Dock Bounce)" 
                        icon={ArrowRight} 
                        toggle={animationSettings.dockBounceEnabled ?? true} 
                        onClick={() => setAnimationSettings({ ...animationSettings, dockBounceEnabled: !(animationSettings.dockBounceEnabled ?? true) })} 
                        isDark={darkMode} 
                    />
                </SettingsSection>

                <SettingsSection title="مقياس وتكبير (Scale & Zoom)" isDark={darkMode}>
                    <RangeControl 
                        label="تكبير عند الفتح (Launch Scale)" 
                        icon={Maximize} 
                        value={animationSettings.appLaunchScale || 0.8} 
                        min={0.5} max={1.5} step={0.05} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, appLaunchScale: v })} 
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="تصغير عند الغلق (Close Scale)" 
                        icon={Maximize} 
                        value={animationSettings.appCloseScale || 0.8} 
                        min={0.5} max={1.5} step={0.05} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, appCloseScale: v })} 
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="ضغط الأيقونة (Icon Press Scale)" 
                        icon={MousePointer2} 
                        value={animationSettings.iconPressScale || 0.9} 
                        min={0.5} max={1.0} step={0.05} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, iconPressScale: v })} 
                        isDark={darkMode}
                    />
                </SettingsSection>

                <SettingsSection title="تأثيرات بصرية (Visual Effects)" isDark={darkMode}>
                    <RangeControl 
                        label="عمق الخلفية (Parallax Factor)" 
                        icon={Move} 
                        value={animationSettings.wallpaperParallaxFactor || 20} 
                        min={0} max={100} step={5} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, wallpaperParallaxFactor: v })} 
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="ضبابية مركز التحكم (CC Blur)" 
                        icon={Droplets} 
                        value={animationSettings.controlCenterBlur || 20} 
                        min={0} max={100} step={5} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, controlCenterBlur: v })} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="عمق تعدد المهام (Task Depth)" 
                        icon={Layers} 
                        value={animationSettings.taskSwitcherDepth || 0.5} 
                        min={0} max={1} step={0.1} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, taskSwitcherDepth: v })} 
                        isDark={darkMode}
                    />
                    <SettingsRow 
                        label="وميض عند الفتح (Opening Flash)" 
                        icon={Zap} 
                        toggle={animationSettings.appOpeningFlashEnabled ?? false} 
                        onClick={() => setAnimationSettings({ ...animationSettings, appOpeningFlashEnabled: !(animationSettings.appOpeningFlashEnabled ?? false) })} 
                        isDark={darkMode} 
                    />
                </SettingsSection>

                <SettingsSection title="أنماط الحركة (Animation Styles)" isDark={darkMode}>
                    <div className="p-4 space-y-4">
                        <div>
                            <span className={`text-xs font-bold block mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>فتح المجلد (Folder Open)</span>
                            <div className="flex gap-2">
                                {['zoom', 'slide', 'fade'].map((type) => (
                                    <button 
                                        key={type}
                                        onClick={() => setAnimationSettings({ ...animationSettings, folderAnimationType: type as any })}
                                        className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize border ${animationSettings.folderAnimationType === type ? 'bg-blue-500 text-white border-blue-500' : (darkMode ? 'bg-gray-800 text-gray-300 border-white/10' : 'bg-gray-50 text-gray-600 border-gray-200')}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className={`text-xs font-bold block mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>الإشعارات (Notifications)</span>
                            <div className="flex gap-2">
                                {['slide', 'scale', 'fade'].map((type) => (
                                    <button 
                                        key={type}
                                        onClick={() => setAnimationSettings({ ...animationSettings, notificationAnimationType: type as any })}
                                        className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize border ${animationSettings.notificationAnimationType === type ? 'bg-blue-500 text-white border-blue-500' : (darkMode ? 'bg-gray-800 text-gray-300 border-white/10' : 'bg-gray-50 text-gray-600 border-gray-200')}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className={`text-xs font-bold block mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>فتح القفل (Unlock)</span>
                            <div className="flex gap-2">
                                {['slide_up', 'fade', 'zoom'].map((type) => (
                                    <button 
                                        key={type}
                                        onClick={() => setAnimationSettings({ ...animationSettings, unlockAnimationType: type as any })}
                                        className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize border ${animationSettings.unlockAnimationType === type ? 'bg-blue-500 text-white border-blue-500' : (darkMode ? 'bg-gray-800 text-gray-300 border-white/10' : 'bg-gray-50 text-gray-600 border-gray-200')}`}
                                    >
                                        {type.replace('_', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection title="تأثيرات إضافية (Misc)" isDark={darkMode}>
                    <RangeControl 
                        label="تكبير الخلفية (Wallpaper Scale)" 
                        icon={ImageIcon} 
                        value={animationSettings.wallpaperScale || 1.1} 
                        min={1} max={1.5} step={0.05} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, wallpaperScale: v })} 
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="زمن ظهور الأيقونة (Icon Delay Ratio)" 
                        icon={Timer} 
                        value={animationSettings.iconLayerRatio || 0.1} 
                        min={0} max={0.8} step={0.05} 
                        onChange={(v: number) => setAnimationSettings({ ...animationSettings, iconLayerRatio: v })} 
                        isDark={darkMode}
                    />
                </SettingsSection>

                <div className="px-4 pb-8">
                    <button 
                        onClick={() => {
                            // Reset to ColorOS 16 preset
                            const preset = ANIMATION_PRESETS.find(p => p.name.includes('ColorOS')) || ANIMATION_PRESETS[0];
                            setAnimationSettings(preset);
                            setHomeAnimationSettings({
                                name: 'Standard', duration: 0.5, staggerDelay: 30, bezier: 'cubic-bezier(0.34, 1.56, 0.64, 1)', translateY: 40, blurEnabled: true, scaleIn: 0.8
                            });
                            playSound('toggle');
                        }}
                        className={`w-full py-3 rounded-xl font-bold text-sm border flex items-center justify-center gap-2 ${darkMode ? 'bg-red-900/20 text-red-400 border-red-900/50' : 'bg-red-50 text-red-600 border-red-100'}`}
                    >
                        <RefreshCw size={14} /> إعادة ضبط القيم الافتراضية
                    </button>
                </div>
            </div>
        </div>
    );
};

const SettingsApp: React.FC<SettingsAppProps> = (props) => {
    const [page, setPage] = useState('main');
    const [isBacking, setIsBacking] = useState(false);
    const [isReturning, setIsReturning] = useState(false);

    const handleBack = () => {
        setIsBacking(true);
        playSound('tap');
        setTimeout(() => {
            setPage('main');
            setIsBacking(false);
            setIsReturning(true);
            setTimeout(() => setIsReturning(false), 350);
        }, 300);
    };

    const { darkMode, setDarkMode, language, aodSettings, setAodSettings, animationSettings, setAnimationSettings, homeAnimationSettings, setHomeAnimationSettings, wallpaperSettings, setWallpaperSettings, navMode, setNavMode, securitySettings, setSecuritySettings, frameBorderRadius, setFrameBorderRadius, userName, setUserName, userImage, setUserImage } = props;
    const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

    const profileInputRef = useRef<HTMLInputElement>(null);

    const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setUserImage(reader.result);
                    playSound('success');
                }
            };
            reader.readAsDataURL(file);
        }
    };

    // Wallpaper Selection Logic
    const [selectedWallpaper, setSelectedWallpaper] = useState<string | null>(null);
    const [showWallpaperMenu, setShowWallpaperMenu] = useState(false);
    const wallpaperInputRef = useRef<HTMLInputElement>(null);

    const handleExternalWallpaper = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setSelectedWallpaper(reader.result);
                    setShowWallpaperMenu(true);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const applyWallpaper = (type: 'lock' | 'home' | 'both') => {
        if (!selectedWallpaper) return;
        
        if (type === 'lock' || type === 'both') {
            props.setLockWallpaper(selectedWallpaper);
        }
        if (type === 'home' || type === 'both') {
            props.setWallpaper(selectedWallpaper);
        }
        
        playSound('success');
        setShowWallpaperMenu(false);
        setSelectedWallpaper(null);
    };

    // Easter Egg Logic
    const [versionClicks, setVersionClicks] = useState(0);
    const [showEasterEgg, setShowEasterEgg] = useState(false);

    const handleVersionClick = () => {
        setVersionClicks(prev => prev + 1);
        if (versionClicks + 1 >= 3) {
            setShowEasterEgg(true);
            setVersionClicks(0);
            playSound('success');
        } else {
            playSound('tap');
        }
    };

    // Local state for changing passcode
    const [newPasscode, setNewPasscode] = useState(securitySettings.passcode);

    const bgClass = darkMode ? 'bg-black text-white' : 'bg-[#f2f2f7] text-black';

    // --- Sub-Pages ---

    if (showEasterEgg) {
        return <Android16EasterEgg onClose={() => setShowEasterEgg(false)} />;
    }

    if (page === 'about') {
        return (
            <div 
                className={`h-full w-full overflow-hidden bg-black ${isBacking ? 'animate-slide-out' : 'animate-slide-in'} cursor-pointer`}
                onClick={handleBack}
            >
                <img 
                    src="https://res.cloudinary.com/dhlxcif1m/image/upload/v1772887171/lop050izc9qv0jhxavvv.jpg" 
                    alt="Device Hero" 
                    className="w-full h-full object-cover"
                />
            </div>
        );
    }

    if (page === 'profile') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="Xiaomi Account" onBack={handleBack} isDark={darkMode} />
                
                <div className="p-6 flex flex-col items-center gap-6">
                    <div className="relative group">
                        <div 
                            onClick={() => profileInputRef.current?.click()}
                            className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 shadow-xl cursor-pointer relative"
                        >
                            {userImage ? (
                                <img src={userImage} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                                    {userName ? userName.charAt(0).toUpperCase() : 'A'}
                                </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <Upload size={24} className="text-white" />
                            </div>
                        </div>
                        <input 
                            type="file" 
                            ref={profileInputRef} 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleProfileImageUpload} 
                        />
                    </div>

                    <div className="w-full space-y-4">
                        <SettingsSection title="Personal Info" isDark={darkMode}>
                            <div className={`p-4 flex flex-col gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                <label className="text-xs font-bold text-gray-500 uppercase">Username</label>
                                <input 
                                    type="text" 
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    className={`w-full bg-transparent border-b-2 outline-none py-1 transition-colors ${darkMode ? 'border-white/10 focus:border-blue-500' : 'border-gray-200 focus:border-blue-500'}`}
                                    placeholder="Enter username"
                                />
                            </div>
                            <SettingsRow label="ID" value="827394821" hasArrow={false} isLast isDark={darkMode} />
                        </SettingsSection>

                        <SettingsSection title="Security" isDark={darkMode}>
                            <SettingsRow label="Phone" value="+1 *** *** 88" isDark={darkMode} />
                            <SettingsRow label="Email" value="guest@xiaomi.com" isLast isDark={darkMode} />
                        </SettingsSection>
                    </div>

                    <p className="text-xs text-gray-500 text-center px-8">
                        Your profile information is used across Xiaomi services to personalize your experience.
                    </p>
                </div>
            </div>
        );
    }

    if (page === 'security') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="كلمة المرور والأمان" onBack={handleBack} isDark={darkMode} />
                
                <div className="flex justify-center py-6">
                    <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Shield size={36} className="text-white" />
                    </div>
                </div>

                <SettingsSection title="قفل الشاشة" isDark={darkMode}>
                    <SettingsRow 
                        label="تفعيل رمز القفل" 
                        toggle={securitySettings.enabled} 
                        onClick={() => setSecuritySettings({...securitySettings, enabled: !securitySettings.enabled})} 
                        icon={Lock}
                        color="bg-green-500"
                        isDark={darkMode} 
                    />
                    
                    {securitySettings.enabled && (
                        <div className={`p-4 flex items-center justify-between border-t ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                            <div className="flex items-center gap-4">
                                <div className="w-9 h-9 rounded-full bg-gray-500 flex items-center justify-center text-white shadow-sm">
                                    <KeyRound size={18} />
                                </div>
                                <span className={`text-[16px] font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>تعيين الرمز</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="text" 
                                    value={newPasscode}
                                    maxLength={4}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/[^0-9]/g, '');
                                        setNewPasscode(val);
                                        if (val.length === 4) {
                                            setSecuritySettings({...securitySettings, passcode: val});
                                            playSound('success');
                                        }
                                    }}
                                    className={`w-16 text-center py-1 rounded-md tracking-widest font-mono font-bold outline-none ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-800 text-white ring-gray-700' : 'bg-gray-100 text-black ring-gray-200'}`}
                                />
                            </div>
                        </div>
                    )}
                </SettingsSection>

                <SettingsSection title="القياسات الحيوية" isDark={darkMode}>
                    <SettingsRow 
                        label="بصمة الإصبع" 
                        subLabel="فتح القفل بالبصمة"
                        toggle={securitySettings.biometricsEnabled} 
                        onClick={() => setSecuritySettings({...securitySettings, biometricsEnabled: !securitySettings.biometricsEnabled})} 
                        icon={Fingerprint}
                        color="bg-blue-500"
                        isLast
                        isDark={darkMode} 
                    />
                </SettingsSection>

                <div className="px-6 text-xs text-gray-500 leading-relaxed text-center mt-4">
                    ملاحظة: رمز الدخول الافتراضي هو 0000. يمكنك تغييره أعلاه. سيتم استخدام بصمة الإصبع بشكل تلقائي في شاشة القفل عند التفعيل.
                </div>
            </div>
        );
    }

    if (page === 'animations') {
        const updateAnim = (key: keyof AnimationSettings, val: any) => setAnimationSettings({ ...animationSettings, [key]: val });

        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="محرك الرسوميات المتقدم" onBack={handleBack} isDark={darkMode} />
                
                <div className="p-4">
                    <div className="bg-blue-500 rounded-2xl p-6 text-white mb-6 shadow-lg shadow-blue-500/20">
                        <h2 className="text-xl font-bold mb-2">Motion Engine</h2>
                        <p className="opacity-90 text-sm">تخصيص دقيق لسرعة وسلاسة النظام.</p>
                    </div>

                    {/* Developer Options Entry */}
                    <div className="mb-4">
                        <div 
                            onClick={() => setPage('developer_animations')}
                            className={`mx-4 p-4 rounded-2xl flex items-center justify-between cursor-pointer border shadow-sm transition-all active:scale-95 ${darkMode ? 'bg-gray-800 border-white/10 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                                    <Code size={20} />
                                </div>
                                <div>
                                    <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>خيارات المطورين</h3>
                                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>تحكم كامل في فيزياء الحركة والمنحنيات</p>
                                </div>
                            </div>
                            <ChevronLeft className={`rtl:rotate-180 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                        </div>
                    </div>

                    <SettingsSection title="محركات المعالجة (GPU + CPU Engine)" isDark={darkMode}>
                        <div className="p-4 flex flex-col gap-4">
                            <div className="flex gap-2">
                                {[
                                    { id: 'light', name: 'معالجة خفيفة', icon: Zap, color: 'text-yellow-500' },
                                    { id: 'medium', name: 'معالجة متوسطة', icon: Activity, color: 'text-blue-500' },
                                    { id: 'heavy', name: 'معالجة ثقيلة', icon: Waves, color: 'text-purple-500' },
                                    { id: 'ultra', name: 'معالجة فائقة', icon: Sparkles, color: 'text-emerald-500' }
                                ].map((eng) => (
                                    <button 
                                        key={eng.id}
                                        onClick={() => {
                                            setAnimationSettings({ ...animationSettings, processingEngine: eng.id });
                                            playSound('tap');
                                        }}
                                        className={`flex-1 py-3 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${animationSettings.processingEngine === eng.id ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-gray-50')}`}
                                    >
                                        <eng.icon size={20} className={eng.color} />
                                        <span className={`text-[10px] font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{eng.name}</span>
                                    </button>
                                ))}
                            </div>
                            <p className={`text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'} text-center leading-relaxed`}>
                                تعمل هذه المحركات على فرض معالجة الرسوميات عبر GPU و CPU لضمان استقرار الإطارات. 
                                <br/>
                                <span className="text-blue-500">ملاحظة: لا يتم تغيير شكل أو سرعة الأنميشن.</span>
                            </p>
                        </div>
                    </SettingsSection>

                    <SettingsSection title="السلاسة البرمجية (Programmatic Smoothness)" isDark={darkMode}>
                        <div className="p-4 grid grid-cols-2 gap-3">
                            {[
                                { id: 'Very Light Smoothness', name: 'سلاسة خفيفة جداً', icon: Zap, color: 'bg-yellow-500' },
                                { id: 'Medium Smoothness', name: 'سلاسة متوسطة', icon: Activity, color: 'bg-blue-500' },
                                { id: 'Heavy Smoothness', name: 'سلاسة ثقيلة', icon: Waves, color: 'bg-purple-500' },
                                { id: 'Smooth Engine v1', name: 'محرك السلاسة v1', icon: Cpu, color: 'bg-blue-500' },
                                { id: 'Fluid Motion v2', name: 'الحركة الانسيابية v2', icon: Activity, color: 'bg-purple-500' },
                                { id: 'Responsive Core', name: 'النواة المستجيبة', icon: Zap, color: 'bg-orange-500' },
                                { id: 'Ultra Fluid (Custom)', name: 'سلاسة فائقة', icon: Sparkles, color: 'bg-indigo-500' },
                                { id: 'Ultimate Smoothness (AI Optimized)', name: 'السلاسة القصوى', icon: Gauge, color: 'bg-emerald-500' }
                            ].map((engine) => (
                                <button 
                                    key={engine.id}
                                    onClick={() => {
                                        const preset = ANIMATION_PRESETS.find(p => p.name === engine.id);
                                        if (preset) setAnimationSettings(preset);
                                        playSound('tap');
                                    }}
                                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative ${animationSettings.name === engine.id ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-gray-50')}`}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${engine.color} text-white shadow-lg`}>
                                        <engine.icon size={24} />
                                    </div>
                                    <span className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{engine.name}</span>
                                    {animationSettings.name === engine.id && (
                                        <div className="absolute top-2 right-2">
                                            <Check size={14} className="text-blue-500" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className="px-4 pb-4">
                            <p className={`text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'} text-center`}>
                                هذه الإعدادات تحسن السلاسة البرمجية عبر تحسين استجابة الواجهة وسرعة المعالجة الرسومية.
                            </p>
                        </div>
                    </SettingsSection>

                    <SettingsSection title="قواعد الأداء (Performance Rules)" isDark={darkMode}>
                        <div className="p-4 space-y-3">
                            <div className={`p-4 rounded-2xl ${darkMode ? 'bg-white/5' : 'bg-gray-50'} flex items-start gap-3 border ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/20">
                                    <Cpu size={16} />
                                </div>
                                <div>
                                    <h4 className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>قاعدة الإغلاق الفوري (Instant Kill)</h4>
                                    <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1 leading-relaxed`}>
                                        عند غلق التطبيق، يتم إيقاف جميع العمليات البرمجية فوراً وتحويله إلى نافذة أنميشن فقط للحفاظ على موارد الجهاز وسلاسة النظام.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SettingsSection>

                    <SettingsSection title="إعدادات التطبيقات (فتح/غلق)" isDark={darkMode}>
                        <RangeControl 
                            label="سرعة الحركة (Duration)" 
                            icon={Timer} 
                            value={animationSettings.duration} 
                            min={0.2} max={1.5} step={0.05} 
                            onChange={(v: number) => updateAnim('duration', v)} 
                            format={(v: number) => `${v}s`} 
                            isDark={darkMode}
                        />
                        <RangeControl 
                            label="حجم النافذة الابتدائي (Scale)" 
                            icon={Scaling} 
                            value={animationSettings.appOpenScale || 0.8} 
                            min={0.5} max={1.2} step={0.05} 
                            onChange={(v: number) => updateAnim('appOpenScale', v)} 
                            isDark={darkMode}
                        />
                        <RangeControl 
                            label="حواف النافذة (Main Radius)" 
                            icon={Maximize} 
                            value={animationSettings.mainBorderRadius ?? animationSettings.windowBorderRadius ?? 48} 
                            min={0} max={100} step={2} 
                            onChange={(v: number) => updateAnim('mainBorderRadius', v)} 
                            format={(v: number) => `${v}px`}
                            isDark={darkMode}
                        />
                        <RangeControl 
                            label="حواف البداية (Initial Radius)" 
                            icon={Box} 
                            value={animationSettings.initialBorderRadius ?? 12} 
                            min={0} max={100} step={2} 
                            onChange={(v: number) => updateAnim('initialBorderRadius', v)} 
                            format={(v: number) => `${v}px`}
                            isDark={darkMode}
                        />
                        <SettingsRow 
                            label="تكبير الأيقونة عند الفتح (Icon Zoom)" 
                            icon={Scaling} 
                            toggle={animationSettings.iconZoomEnabled ?? true} 
                            onClick={() => updateAnim('iconZoomEnabled', !(animationSettings.iconZoomEnabled ?? true))} 
                            isDark={darkMode} 
                        />
                        <SettingsRow 
                            label="ضبابية الخلفية (Wallpaper Blur)" 
                            icon={Droplets} 
                            toggle={animationSettings.wallpaperBlurEnabled ?? true} 
                            onClick={() => updateAnim('wallpaperBlurEnabled', !(animationSettings.wallpaperBlurEnabled ?? true))} 
                            isLast
                            isDark={darkMode} 
                        />
                    </SettingsSection>

                    <SettingsSection title="أنيميشن مركز التحكم" isDark={darkMode}>
                        <div className="grid grid-cols-2 gap-2 p-2">
                            {['slide', 'zoom', 'elastic', 'fade'].map((type) => (
                                <button 
                                    key={type}
                                    onClick={() => updateAnim('controlCenterType', type)}
                                    className={`py-3 px-2 rounded-xl text-xs font-bold capitalize transition-all border ${animationSettings.controlCenterType === type ? 'bg-indigo-500 text-white border-indigo-500' : (darkMode ? 'bg-gray-800 text-gray-300 border-white/10' : 'bg-gray-50 text-gray-600 border-gray-200')}`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </SettingsSection>

                    <SettingsSection title="إعدادات مسبقة (Presets)" isDark={darkMode}>
                        {ANIMATION_PRESETS.map((preset, idx) => (
                            <SettingsRow 
                                key={preset.name}
                                label={preset.name}
                                subLabel={preset.description || `${preset.duration}s`}
                                icon={Zap}
                                color={animationSettings.name === preset.name ? 'bg-blue-500' : 'bg-gray-300'}
                                onClick={() => setAnimationSettings(preset)}
                                hasArrow={false}
                                value={animationSettings.name === preset.name ? <Check size={20} className="text-blue-500" /> : null}
                                isLast={idx === ANIMATION_PRESETS.length - 1}
                                isDark={darkMode}
                            />
                        ))}
                    </SettingsSection>
                </div>
            </div>
        );
    }

    // --- Developer Animations Page (Using Extracted Component) ---
    if (page === 'developer_animations') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <DeveloperAnimationsPage 
                    animationSettings={animationSettings}
                    setAnimationSettings={setAnimationSettings}
                    homeAnimationSettings={homeAnimationSettings}
                    setHomeAnimationSettings={setHomeAnimationSettings}
                    darkMode={darkMode}
                    onBack={() => {
                        setIsBacking(true);
                        playSound('tap');
                        setTimeout(() => {
                            setPage('animations');
                            setIsBacking(false);
                        }, 300);
                    }}
                />
            </div>
        );
    }

    if (page === 'display') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="الشاشة والسطوع" onBack={handleBack} isDark={darkMode} />
                
                <div className={`p-6 flex justify-center gap-8 mb-6 py-8 mx-4 rounded-2xl mt-4 border ${darkMode ? 'bg-[#1c1c1e] border-white/10' : 'bg-white border-gray-100'}`}>
                    <div className="flex flex-col items-center gap-3 cursor-pointer" onClick={() => setDarkMode(false)}>
                        <div className={`w-20 h-32 bg-[#f2f2f7] border-4 rounded-xl flex items-end justify-center pb-2 transition-all ${!darkMode ? 'border-blue-500 shadow-md' : 'border-gray-200'}`}>
                            <span className="text-xs font-bold text-black mb-2">فاتح</span>
                        </div>
                        <span className={`text-sm font-bold ${!darkMode ? 'text-blue-600' : 'text-gray-500'}`}>Light Mode</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 cursor-pointer" onClick={() => setDarkMode(true)}>
                        <div className={`w-20 h-32 bg-[#1c1c1e] border-4 rounded-xl flex items-end justify-center pb-2 transition-all ${darkMode ? 'border-blue-500 shadow-md' : 'border-gray-600'}`}>
                            <span className="text-xs font-bold text-white mb-2">داكن</span>
                        </div>
                        <span className={`text-sm font-bold ${darkMode ? 'text-blue-600' : 'text-gray-500'}`}>Dark Mode</span>
                    </div>
                </div>

                <SettingsSection isDark={darkMode}>
                    <SettingsRow label="تلقائي" toggle={true} isLast isDark={darkMode} />
                </SettingsSection>

                <SettingsSection title="العرض" isDark={darkMode}>
                    <SettingsRow label="حجم الخط" hasArrow isDark={darkMode} />
                    <SettingsRow label="وضع ملء الشاشة" toggle={props.fullScreen} onClick={() => props.setFullScreen?.(!props.fullScreen)} isDark={darkMode} />
                    <RangeControl 
                        label="حواف الهاتف (Frame Radius)" 
                        icon={Maximize} 
                        value={frameBorderRadius} 
                        min={0} max={70} step={1} 
                        onChange={(v: number) => setFrameBorderRadius(v)} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="حواف الشاشة (Screen Radius)" 
                        icon={Maximize} 
                        value={props.screenCornerRadius} 
                        min={0} max={70} step={1} 
                        onChange={(v: number) => props.setScreenCornerRadius(v)} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="سمك الحواف (Bezel Width)" 
                        icon={Maximize} 
                        value={props.screenBezelWidth} 
                        min={0} max={20} step={1} 
                        onChange={(v: number) => props.setScreenBezelWidth(v)} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                </SettingsSection>

                <SettingsSection title="تخصيص النوتش (Dynamic Island)" isDark={darkMode}>
                    <RangeControl 
                        label="العرض (Width)" 
                        icon={Scaling} 
                        value={props.notchSettings.width} 
                        min={20} max={150} step={1} 
                        onChange={(v: number) => props.setNotchSettings({ ...props.notchSettings, width: v })} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="الارتفاع (Height)" 
                        icon={Scaling} 
                        value={props.notchSettings.height} 
                        min={20} max={50} step={1} 
                        onChange={(v: number) => props.setNotchSettings({ ...props.notchSettings, height: v })} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                    <RangeControl 
                        label="الحواف (Radius)" 
                        icon={Circle} 
                        value={props.notchSettings.borderRadius} 
                        min={0} max={50} step={1} 
                        onChange={(v: number) => props.setNotchSettings({ ...props.notchSettings, borderRadius: v })} 
                        format={(v: number) => `${v}px`}
                        isDark={darkMode}
                    />
                </SettingsSection>
            </div>
        );
    }

    if (page === 'wallpaper') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'} relative`}>
                <Header title="الخلفيات" onBack={handleBack} isDark={darkMode} />
                
                <div className="p-4 pb-24">
                    <div onClick={() => setPage('wallpaper_studio')} className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-6 text-white mb-6 shadow-lg cursor-pointer transform transition-transform active:scale-95">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2"><Sparkles size={20} /> استوديو الخلفيات</h2>
                                <p className="opacity-90 text-sm mt-1">تخصيص كامل، فلاتر، وضبابية</p>
                            </div>
                            <ChevronLeft className="rtl:rotate-180" />
                        </div>
                    </div>

                    {/* Add External Wallpaper Button */}
                    <div 
                        onClick={() => wallpaperInputRef.current?.click()}
                        className={`w-full p-4 mb-6 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 cursor-pointer transition-colors ${darkMode ? 'border-white/20 hover:bg-white/5' : 'border-gray-300 hover:bg-gray-50'}`}
                    >
                        <Upload size={24} className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
                        <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>إضافة خلفية خارجية</span>
                        <input 
                            type="file" 
                            ref={wallpaperInputRef} 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleExternalWallpaper} 
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {WALLPAPERS.map(wp => (
                            <div 
                                key={wp.id} 
                                className={`aspect-[9/19] rounded-2xl overflow-hidden relative cursor-pointer border-4 transition-all shadow-sm ${props.currentWallpaper === wp.url ? 'border-green-500 scale-95' : 'border-transparent hover:scale-105'}`}
                                onClick={() => { 
                                    setSelectedWallpaper(wp.url);
                                    setShowWallpaperMenu(true);
                                    playSound('tap'); 
                                }}
                            >
                                <img src={wp.thumb} className="w-full h-full object-cover" />
                                <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/60 to-transparent p-2">
                                    <span className="text-white text-[10px] font-bold truncate block">{wp.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Wallpaper Selection Menu Modal */}
                {showWallpaperMenu && (
                    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center animate-in fade-in duration-200">
                        <div className={`w-full p-6 rounded-t-[30px] ${darkMode ? 'bg-[#1c1c1e]' : 'bg-white'} animate-in slide-in-from-bottom duration-300 pb-10`}>
                            <div className="flex justify-between items-center mb-6">
                                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>تعيين الخلفية</h3>
                                <button onClick={() => setShowWallpaperMenu(false)} className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-black'}`}>
                                    <X size={20} />
                                </button>
                            </div>
                            
                            <div className="flex flex-col gap-3">
                                <button 
                                    onClick={() => applyWallpaper('lock')}
                                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 ${darkMode ? 'bg-gray-800 text-white active:bg-gray-700' : 'bg-gray-100 text-black active:bg-gray-200'}`}
                                >
                                    <Lock size={20} />
                                    شاشة القفل فقط
                                </button>
                                <button 
                                    onClick={() => applyWallpaper('home')}
                                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 ${darkMode ? 'bg-gray-800 text-white active:bg-gray-700' : 'bg-gray-100 text-black active:bg-gray-200'}`}
                                >
                                    <Home size={20} />
                                    الشاشة الرئيسية فقط
                                </button>
                                <button 
                                    onClick={() => applyWallpaper('both')}
                                    className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 bg-blue-600 text-white active:bg-blue-700 shadow-lg shadow-blue-500/30"
                                >
                                    <Layers size={20} />
                                    كلاهما
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    if (page === 'wallpaper_studio') {
        const ws = wallpaperSettings;
        const update = (key: keyof WallpaperSettings, val: any) => setWallpaperSettings({ ...ws, [key]: val });

        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="استوديو الخلفيات (30+ ميزة)" onBack={() => {
                    setIsBacking(true);
                    playSound('tap');
                    setTimeout(() => {
                        setPage('wallpaper');
                        setIsBacking(false);
                    }, 300);
                }} isDark={darkMode} />
                
                {/* Preview */}
                <div className="p-4 flex justify-center">
                    <div className="w-32 h-64 rounded-xl shadow-xl overflow-hidden relative border-4 border-white">
                        <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ 
                                backgroundImage: `url(${props.currentWallpaper})`,
                                filter: `
                                    blur(${ws.blur}px) 
                                    brightness(${ws.brightness}) 
                                    contrast(${ws.contrast}) 
                                    saturate(${ws.saturation}) 
                                    grayscale(${ws.grayscale}) 
                                    sepia(${ws.sepia}) 
                                    hue-rotate(${ws.hueRotate}deg) 
                                    invert(${ws.invert})
                                `,
                                transform: `scale(${ws.scale})`,
                                opacity: ws.opacity
                            }}
                        ></div>
                        <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: ws.overlayColor, opacity: ws.overlayOpacity }}></div>
                        {ws.vignette > 0 && <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(circle, transparent ${100 - (ws.vignette * 100)}%, black 150%)` }}></div>}
                    </div>
                </div>

                <SettingsSection title="تأثيرات أساسية" isDark={darkMode}>
                    <RangeControl label="التمويه (Blur)" icon={Droplets} value={ws.blur} min={0} max={20} step={1} onChange={(v: number) => update('blur', v)} format={(v: number) => `${v}px`} isDark={darkMode} />
                    <RangeControl label="السطوع (Brightness)" icon={Sun} value={ws.brightness} min={0.2} max={2} step={0.1} onChange={(v: number) => update('brightness', v)} isDark={darkMode} />
                    <RangeControl label="التباين (Contrast)" icon={Contrast} value={ws.contrast} min={0.5} max={2} step={0.1} onChange={(v: number) => update('contrast', v)} isDark={darkMode} />
                    <RangeControl label="التشبع (Saturation)" icon={Activity} value={ws.saturation} min={0} max={2} step={0.1} onChange={(v: number) => update('saturation', v)} isDark={darkMode} />
                </SettingsSection>

                <SettingsSection title="فلاتر الألوان" isDark={darkMode}>
                    <RangeControl label="تدرج الرمادي (B&W)" icon={Moon} value={ws.grayscale} min={0} max={1} step={0.1} onChange={(v: number) => update('grayscale', v)} isDark={darkMode} />
                    <RangeControl label="بني داكن (Sepia)" icon={Layers} value={ws.sepia} min={0} max={1} step={0.1} onChange={(v: number) => update('sepia', v)} isDark={darkMode} />
                    <RangeControl label="تدوير الألوان (Hue)" icon={RotateCw} value={ws.hueRotate} min={0} max={360} step={10} onChange={(v: number) => update('hueRotate', v)} format={(v: number) => `${v}°`} isDark={darkMode} />
                    <RangeControl label="عكس الألوان (Invert)" icon={RefreshCw} value={ws.invert} min={0} max={1} step={0.1} onChange={(v: number) => update('invert', v)} isDark={darkMode} />
                </SettingsSection>

                <SettingsSection title="الهندسة والأبعاد" isDark={darkMode}>
                    <RangeControl label="التقريب (Zoom)" icon={Scaling} value={ws.scale} min={1} max={2} step={0.05} onChange={(v: number) => update('scale', v)} isDark={darkMode} />
                    <RangeControl label="تأثير المنظور (Parallax)" icon={Move} value={ws.parallaxStrength} min={0} max={60} step={5} onChange={(v: number) => update('parallaxStrength', v)} isDark={darkMode} />
                    <RangeControl label="تعنيم الحواف (Vignette)" icon={Circle} value={ws.vignette} min={0} max={1} step={0.1} onChange={(v: number) => update('vignette', v)} isDark={darkMode} />
                </SettingsSection>

                <SettingsSection title="الطبقة اللونية (Overlay)" isDark={darkMode}>
                    <div className={`p-4 flex gap-2 overflow-x-auto no-scrollbar border-b ${darkMode ? 'border-white/10' : 'border-gray-100'}`}>
                        {['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'].map(c => (
                            <div key={c} onClick={() => update('overlayColor', c)} className={`w-8 h-8 rounded-full border-2 cursor-pointer ${ws.overlayColor === c ? 'border-blue-500 scale-110' : (darkMode ? 'border-white/20' : 'border-gray-200')}`} style={{ backgroundColor: c }}></div>
                        ))}
                    </div>
                    <RangeControl label="شفافية الطبقة" icon={Droplets} value={ws.overlayOpacity} min={0} max={0.8} step={0.05} onChange={(v: number) => update('overlayOpacity', v)} isDark={darkMode} />
                </SettingsSection>

                <div className="px-4 py-6">
                    <button onClick={() => setWallpaperSettings({
                        blur: 0, brightness: 1, contrast: 1, saturation: 1, grayscale: 0, sepia: 0, hueRotate: 0, invert: 0, opacity: 1, scale: 1, parallaxStrength: 20, vignette: 0, overlayColor: '#000000', overlayOpacity: 0, noise: 0
                    })} className={`w-full py-3 rounded-xl font-bold text-sm ${darkMode ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-600'}`}>
                        إعادة تعيين جميع التأثيرات
                    </button>
                </div>
            </div>
        );
    }

    if (page === 'aod') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="شاشة العرض الدائم" onBack={handleBack} isDark={darkMode} />
                <div className="flex justify-center py-8">
                    <div className="w-32 h-64 bg-black rounded-[24px] border-4 border-gray-300 flex flex-col items-center justify-center gap-4 shadow-xl">
                        <span className="text-white font-thin text-3xl">10:09</span>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                        </div>
                    </div>
                </div>
                <SettingsSection isDark={darkMode}>
                    <SettingsRow label="تفعيل Always On Display" toggle={aodSettings.enabled} onClick={() => setAodSettings({...aodSettings, enabled: !aodSettings.enabled})} isLast isDark={darkMode} />
                </SettingsSection>
                {aodSettings.enabled && (
                    <>
                        <SettingsSection title="التخصيص" isDark={darkMode}>
                            <SettingsRow label="عرض الخلفية" toggle={aodSettings.showWallpaper} onClick={() => setAodSettings({...aodSettings, showWallpaper: !aodSettings.showWallpaper})} isDark={darkMode} />
                            <SettingsRow label="عرض الإشعارات" toggle={aodSettings.showNotifications} onClick={() => setAodSettings({...aodSettings, showNotifications: !aodSettings.showNotifications})} isDark={darkMode} />
                            <SettingsRow label="عرض الموسيقى" toggle={aodSettings.showMusic} onClick={() => setAodSettings({...aodSettings, showMusic: !aodSettings.showMusic})} isLast isDark={darkMode} />
                        </SettingsSection>

                        <SettingsSection title="السطوع (Dimming)" isDark={darkMode}>
                            <RangeControl 
                                label="مستوى التعتيم" 
                                icon={Sun} 
                                value={aodSettings.dimming * 100} 
                                min={10} max={100} step={1} 
                                onChange={(v: number) => setAodSettings({...aodSettings, dimming: v / 100})} 
                                format={(v: number) => `${v}%`}
                                isDark={darkMode}
                            />
                        </SettingsSection>

                        <SettingsSection title="نمط الساعة" isDark={darkMode}>
                            <div className="grid grid-cols-2 gap-3 p-4">
                                {[
                                    { id: 'classic', name: 'كلاسيكي' },
                                    { id: 'digital_bold', name: 'رقمي عريض' },
                                    { id: 'analog', name: 'عقارب' },
                                    { id: 'text_stacked', name: 'نصي متراص' },
                                    { id: 'origin_textile', name: 'نسيج' },
                                    { id: 'origin_glass', name: 'زجاجي' }
                                ].map((style, idx) => (
                                    <button 
                                        key={style.id}
                                        onClick={() => setAodSettings({...aodSettings, clockStyle: style.id as any})}
                                        className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${aodSettings.clockStyle === style.id ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-gray-50')}`}
                                    >
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
                                            <Timer size={20} className={aodSettings.clockStyle === style.id ? 'text-blue-500' : (darkMode ? 'text-gray-400' : 'text-gray-500')} />
                                        </div>
                                        <span className={`text-[10px] font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{style.name}</span>
                                    </button>
                                ))}
                            </div>
                        </SettingsSection>
                    </>
                )}
            </div>
        );
    }

    if (page === 'device_model') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="هيكل الجهاز ولونه" onBack={handleBack} isDark={darkMode} />
                <div className="p-4 flex flex-col gap-6">
                    
                    {/* 3D Model Viewer */}
                    <div className={`w-full h-[400px] rounded-3xl overflow-hidden shadow-sm border relative ${darkMode ? 'bg-[#1c1c1e] border-white/10' : 'bg-white border-gray-200'}`}>
                        <div className="sketchfab-embed-wrapper h-full w-full"> 
                            <iframe 
                                title="Xiaomi Redmi 12" 
                                frameBorder="0" 
                                allowFullScreen 
                                className="w-full h-full"
                                allow="autoplay; fullscreen; xr-spatial-tracking" 
                                src="https://sketchfab.com/models/1ea1d2875947454183fd70b77fdc4e4d/embed?autostart=1&ui_theme=dark"
                            > 
                            </iframe> 
                        </div>
                        
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none">
                            <p className="bg-black/50 backdrop-blur text-white text-[10px] px-3 py-1 rounded-full">
                                Xiaomi Redmi 12 by youssef-hamdan
                            </p>
                        </div>
                    </div>

                    <SettingsSection title="لون إطار النظام" isDark={darkMode}>
                        <div className="p-4 grid grid-cols-4 gap-4">
                            {Object.entries(DEVICE_COLORS).map(([key, color]) => (
                                <div 
                                    key={key}
                                    onClick={() => { props.setDeviceColor(key as DeviceColor); playSound('tap'); }}
                                    className={`flex flex-col items-center gap-2 cursor-pointer group`}
                                >
                                    <div 
                                        className={`w-12 h-12 rounded-full shadow-lg border-2 transition-all ${props.deviceColor === key ? 'scale-110 border-blue-500' : 'border-white group-hover:scale-105'}`}
                                        style={{ backgroundColor: color.hex }}
                                    ></div>
                                    <span className={`text-[10px] font-bold ${props.deviceColor === key ? 'text-blue-600' : (darkMode ? 'text-gray-400' : 'text-gray-500')}`}>
                                        {color.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </SettingsSection>

                    <div className="px-4 text-xs text-center text-gray-400">
                        ملاحظة: تغيير اللون هنا يغير إطار المحاكي (Bezel) فقط، ولا يغير لون المجسم ثلاثي الأبعاد أعلاه.
                    </div>
                </div>
            </div>
        );
    }

    if (page === 'navigation') {
        return (
            <div className={`h-full overflow-y-auto ${bgClass} ${isBacking ? 'animate-slide-out' : 'animate-slide-in'}`}>
                <Header title="التنقل في النظام" onBack={handleBack} isDark={darkMode} />
                
                <div className="p-6">
                    <div className={`rounded-2xl p-6 shadow-sm mb-6 flex flex-col gap-6 ${darkMode ? 'bg-[#1c1c1e] border border-white/10' : 'bg-white'}`}>
                        <div 
                            className={`flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${navMode === 'gestures' ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-white/10 hover:border-white/30' : 'border-gray-100 hover:border-gray-300')}`}
                            onClick={() => setNavMode('gestures')}
                        >
                            <div className="w-16 h-24 bg-gray-200 rounded-lg relative overflow-hidden shadow-inner">
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-400 rounded-full"></div>
                            </div>
                            <div className="flex flex-col justify-center">
                                <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>إيماءات السحب</h3>
                                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>اسحب لأعلى للذهاب للرئيسية، اسحب مع التوقف للتطبيقات المفتوحة.</p>
                            </div>
                            {navMode === 'gestures' && <Check className="text-blue-500 self-center ml-auto" />}
                        </div>

                        <div 
                            className={`flex gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${navMode === 'buttons' ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-white/10 hover:border-white/30' : 'border-gray-100 hover:border-gray-300')}`}
                            onClick={() => setNavMode('buttons')}
                        >
                            <div className="w-16 h-24 bg-gray-200 rounded-lg relative overflow-hidden shadow-inner flex items-end justify-center pb-2 gap-1">
                                <div className="w-3 h-3 bg-gray-400 rounded-[1px]"></div>
                                <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                                <div className="w-3 h-3 bg-gray-400" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}></div>
                            </div>
                            <div className="flex flex-col justify-center">
                                <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>أزرار التنقل</h3>
                                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>استخدم الأزرار التقليدية في أسفل الشاشة للرجوع والرئيسية.</p>
                            </div>
                            {navMode === 'buttons' && <Check className="text-blue-500 self-center ml-auto" />}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --- Main Page ---
    return (
        <div className={`h-full overflow-y-auto font-sans ${bgClass} pb-20 ${isReturning ? 'animate-slide-in-left' : (isBacking ? 'animate-slide-out-left' : '')}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
            
            {/* HyperOS Header Style */}
            <div className={`pt-14 pb-4 px-6 sticky top-0 z-10 transition-colors duration-300 ${darkMode ? 'bg-black' : 'bg-[#f6f6f6]'}`}>
                <div className="flex justify-between items-center mb-4">
                    <h1 className={`text-3xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h1>
                </div>
                
                {/* Search Bar */}
                <div className={`w-full h-12 rounded-full flex items-center px-4 gap-3 mb-6 ${darkMode ? 'bg-[#1c1c1e]' : 'bg-white'} shadow-sm`}>
                    <Search size={20} className="text-gray-400" />
                    <span className="text-gray-400 text-sm">Search settings...</span>
                </div>

                {/* Profile Card */}
                <div 
                    onClick={() => setPage('profile')}
                    className={`w-full rounded-[20px] p-4 flex items-center gap-4 mb-6 cursor-pointer transform transition-transform active:scale-95 ${darkMode ? 'bg-[#1c1c1e]' : 'bg-white'} shadow-sm`}
                >
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold shadow-md">
                        {userImage ? (
                            <img src={userImage} className="w-full h-full object-cover" />
                        ) : (
                            userName ? userName.charAt(0).toUpperCase() : 'A'
                        )}
                    </div>
                    <div className="flex-1">
                        <h2 className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{userName || 'Xiaomi User'}</h2>
                        <p className="text-xs text-gray-500">Xiaomi Account</p>
                    </div>
                    <ChevronRight size={20} className={darkMode ? 'text-gray-600' : 'text-gray-400'} />
                </div>
            </div>

            {/* Sections */}
            <SettingsSection isDark={darkMode}>
                <SettingsRow 
                    label="About phone" 
                    subLabel="HyperOS 1.0"
                    icon={Smartphone} 
                    color="bg-blue-500"
                    onClick={() => setPage('about')}
                    isDark={darkMode}
                />
                <SettingsRow 
                    label="System apps updater" 
                    icon={RefreshCw} 
                    color="bg-orange-500"
                    isDark={darkMode}
                    isLast
                />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={Wifi} color="bg-blue-500" label="Wi-Fi" value="Connected" onClick={() => {}} isDark={darkMode} />
                <SettingsRow icon={Bluetooth} color="bg-blue-600" label="Bluetooth" value="On" onClick={() => {}} isDark={darkMode} />
                <SettingsRow icon={Signal} color="bg-green-500" label="Mobile networks" onClick={() => {}} isLast isDark={darkMode} />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={ImageIcon} color="bg-pink-500" label="Wallpaper" onClick={() => setPage('wallpaper')} isDark={darkMode} />
                <SettingsRow icon={Sun} color="bg-orange-400" label="Display & Brightness" onClick={() => setPage('display')} isDark={darkMode} />
                <SettingsRow icon={LayoutGrid} color="bg-purple-500" label="Home screen" onClick={() => setPage('homescreen')} isDark={darkMode} />
                <SettingsRow icon={Lock} color="bg-indigo-500" label="Lock screen" onClick={() => setPage('security')} isLast isDark={darkMode} />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={Bell} color="bg-teal-500" label="Notifications & Control center" onClick={() => setPage('control_center')} isDark={darkMode} />
                <SettingsRow icon={Volume2} color="bg-green-500" label="Sound & vibration" onClick={() => {}} isLast isDark={darkMode} />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={Battery} color="bg-green-600" label="Battery" value="85%" onClick={() => setPage('battery')} isDark={darkMode} />
                <SettingsRow icon={LayoutGrid} color="bg-yellow-500" label="Apps" onClick={() => {}} isDark={darkMode} />
                <SettingsRow icon={SlidersHorizontal} color="bg-gray-500" label="Additional settings" onClick={() => setPage('general')} isLast isDark={darkMode} />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={Sparkles} color="bg-purple-600" label="Advanced Animations" onClick={() => setPage('animations')} isLast isDark={darkMode} />
            </SettingsSection>

            <SettingsSection isDark={darkMode}>
                <SettingsRow icon={Box} color="bg-gray-800" label="Device Model (3D)" onClick={() => setPage('device_model')} isDark={darkMode} />
                <SettingsRow icon={Aperture} color="bg-orange-500" label="Always On Display" onClick={() => setPage('aod')} isDark={darkMode} />
                <SettingsRow icon={Navigation} color="bg-purple-600" label="System Navigation" subLabel={navMode === 'gestures' ? 'Gestures' : 'Buttons'} onClick={() => setPage('navigation')} isLast isDark={darkMode} />
            </SettingsSection>

            <div className="px-4 pb-12 pt-4 text-center">
                <p className={`text-xs font-medium ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>HyperOS 1.0 | Android 14</p>
            </div>
        </div>
    );
};

export default SettingsApp;
