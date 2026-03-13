
import React, { useState, useEffect, useRef } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../constants';
import { LanguageCode } from '../types';
import { ArrowRight, Check, Sparkles, Layers, Globe, Smartphone, ArrowLeft, Zap } from 'lucide-react';
import { playSound } from '../utils/SoundManager';

interface WelcomeScreenProps {
    onComplete: (lang: LanguageCode) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
    const [selectedLang, setSelectedLang] = useState<LanguageCode>('ar');
    const [step, setStep] = useState(0); 
    const [exiting, setExiting] = useState(false);
    const [transitioning, setTransitioning] = useState(false);
    
    // HyperOS Animation States
    const [logoState, setLogoState] = useState(0);

    const t = TRANSLATIONS[selectedLang] || TRANSLATIONS['en'];
    const isRTL = selectedLang === 'ar' || selectedLang === 'fa' || selectedLang === 'ur';

    // Logo Animation Loop
    useEffect(() => {
        const interval = setInterval(() => {
            setLogoState(prev => (prev + 1) % 4);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleNext = () => {
        playSound('tap');
        setTransitioning(true);
        setTimeout(() => {
            setStep(prev => prev + 1);
            setTransitioning(false);
        }, 400); // Wait for exit animation
    };

    const handleComplete = () => {
        playSound('success');
        setExiting(true);
        setTimeout(() => {
            onComplete(selectedLang);
        }, 1200); 
    };

    // --- Liquid Components ---

    const LiquidCard = ({ children, className = '', delay = 0 }: any) => (
        <div 
            className={`relative overflow-hidden bg-white/10 backdrop-blur-[40px] border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] ${className}`}
            style={{ 
                animation: `floatUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                animationDelay: `${delay}ms`,
                opacity: 0,
                transform: 'translate3d(0, 20px, 0)'
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
            {/* Glossy Reflection */}
            <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-b from-transparent via-white/5 to-transparent rotate-45 pointer-events-none"></div>
            <div className="relative z-10">{children}</div>
        </div>
    );

    const LiquidButton = ({ onClick, children, primary = false, className = '' }: any) => (
        <button 
            onClick={onClick}
            className={`relative overflow-hidden group transition-all duration-300 active:scale-95 flex items-center justify-center gap-2
                ${primary 
                    ? 'bg-black text-white shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)]' 
                    : 'bg-white/20 text-gray-800 border border-white/40 hover:bg-white/30'}
                ${className}
            `}
        >
            {primary && (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            )}
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </button>
    );

    return (
        <div 
            className={`absolute inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden font-['Cairo'] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${exiting ? 'opacity-0 scale-125 pointer-events-none filter blur-xl' : 'opacity-100'}`}
            dir={isRTL ? 'rtl' : 'ltr'}
        >
            
            {/* --- Alive Fluid Background --- */}
            <div className="absolute inset-0 bg-[#f8f9fa] z-0">
                {/* Moving Orbs */}
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[80px] animate-[blob_10s_infinite]"></div>
                <div className="absolute top-[20%] right-[-20%] w-[500px] h-[500px] bg-purple-400/20 rounded-full mix-blend-multiply filter blur-[80px] animate-[blob_10s_infinite_2s]"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-pink-400/20 rounded-full mix-blend-multiply filter blur-[80px] animate-[blob_10s_infinite_4s]"></div>
                
                {/* Noise/Texture */}
                <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
            </div>

            {/* --- Content Container --- */}
            <div className={`relative z-10 w-full h-full flex flex-col`}>
                
                {/* STEP 0: LANGUAGE SELECTION */}
                {step === 0 && (
                    <div className={`flex flex-col h-full p-6 transition-all duration-500 ${transitioning ? 'opacity-0 -translate-x-10 rtl:translate-x-10 blur-sm' : 'opacity-100 translate-x-0'}`}>
                        
                        {/* Logo Area */}
                        <div className="flex-1 flex flex-col items-center justify-center gap-8 min-h-[300px]">
                            <div className="relative w-28 h-28 animate-in zoom-in duration-1000">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-[30px] opacity-20 blur-xl animate-pulse"></div>
                                <div className="absolute inset-0 bg-white/40 backdrop-blur-2xl rounded-[30px] border border-white/50 shadow-2xl flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"></div>
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Magisk_Logo.png/512px-Magisk_Logo.png" className="w-16 h-16 object-contain relative z-10 drop-shadow-lg" />
                                </div>
                            </div>

                            <div className="text-center space-y-2">
                                <h1 className="text-4xl font-bold tracking-tight text-gray-900 drop-shadow-sm">
                                    مرحباً بك
                                </h1>
                                <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                                    ColorOS 16
                                </p>
                            </div>
                        </div>

                        {/* Liquid Language List */}
                        <div className="h-[320px] w-full max-w-md mx-auto relative z-20">
                            <LiquidCard className="h-full rounded-[32px] flex flex-col" delay={200}>
                                <div className="px-6 py-5 border-b border-white/10 bg-white/20 flex justify-between items-center">
                                    <span className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Globe size={16} className="text-blue-500" /> {isRTL ? 'اللغة' : 'Language'}
                                    </span>
                                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse"></div>
                                </div>
                                
                                <div className="flex-1 overflow-y-auto p-3 no-scrollbar space-y-2">
                                    {LANGUAGES.map((lang, index) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => { setSelectedLang(lang.code); playSound('tap'); }}
                                            className={`w-full flex items-center justify-between p-4 rounded-[20px] transition-all duration-300 relative overflow-hidden
                                                ${selectedLang === lang.code 
                                                    ? 'bg-blue-500 text-white shadow-lg scale-[1.02]' 
                                                    : 'bg-white/40 text-gray-600 hover:bg-white/60'}`}
                                            style={{ 
                                                animation: `slideInRight 0.5s ease-out forwards`,
                                                opacity: 0,
                                                animationDelay: `${300 + (index * 50)}ms`
                                            }}
                                        >
                                            <div className="flex items-center gap-4 relative z-10">
                                                <span className="text-2xl filter drop-shadow-sm">{lang.flag}</span>
                                                <span className={`text-base ${selectedLang === lang.code ? 'font-bold' : 'font-medium'}`}>
                                                    {lang.name}
                                                </span>
                                            </div>
                                            {selectedLang === lang.code && (
                                                <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm">
                                                    <Check size={16} strokeWidth={3} />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </LiquidCard>
                        </div>

                        {/* Next Action */}
                        <div className="mt-8 flex justify-center pb-4">
                            <LiquidButton 
                                onClick={handleNext} 
                                primary 
                                className="w-16 h-16 rounded-full !p-0 shadow-2xl animate-[bounce_2s_infinite]"
                            >
                                {isRTL ? <ArrowLeft size={24} /> : <ArrowRight size={24} />}
                            </LiquidButton>
                        </div>
                    </div>
                )}

                {/* STEP 1: PHILOSOPHY & START */}
                {step === 1 && (
                    <div className={`flex flex-col h-full p-6 animate-in slide-in-from-right-10 fade-in duration-700`}>
                        <div className="flex-1 flex flex-col justify-center items-center gap-10">
                            
                            {/* Visual Art - Glass Stack */}
                            <div className="relative w-72 h-72">
                                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-200 to-blue-200 rounded-full filter blur-[60px] animate-pulse opacity-60"></div>
                                
                                {/* Card 1 (Back) */}
                                <div className="absolute inset-4 bg-white/20 backdrop-blur-sm rounded-[40px] border border-white/30 transform rotate-6 scale-90 opacity-60 transition-transform duration-[3000ms] hover:rotate-12"></div>
                                
                                {/* Card 2 (Middle) */}
                                <div className="absolute inset-4 bg-white/30 backdrop-blur-md rounded-[40px] border border-white/40 transform -rotate-3 scale-95 opacity-80 transition-transform duration-[3000ms] hover:-rotate-6"></div>
                                
                                {/* Card 3 (Front - Main) */}
                                <LiquidCard className="absolute inset-4 rounded-[40px] flex items-center justify-center hover:scale-105 transition-transform duration-500">
                                    <div className="grid grid-cols-2 gap-6 p-8">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600"><Sparkles size={24} /></div>
                                            <span className="text-[10px] font-bold text-gray-500">جماليات</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-600"><Layers size={24} /></div>
                                            <span className="text-[10px] font-bold text-gray-500">طبقات</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-600"><Zap size={24} /></div>
                                            <span className="text-[10px] font-bold text-gray-500">سرعة</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-600"><Smartphone size={24} /></div>
                                            <span className="text-[10px] font-bold text-gray-500">ذكاء</span>
                                        </div>
                                    </div>
                                </LiquidCard>
                            </div>

                            <div className="text-center space-y-4 max-w-xs relative z-10">
                                <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 drop-shadow-sm">
                                    {isRTL ? 'تصميم مائي' : 'Aquamorphic'}
                                </h2>
                                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                                    {isRTL 
                                        ? 'تجربة مستوحاة من حركة المياه، انسيابية، هادئة، وحيوية.' 
                                        : 'Fluid interactions inspired by water. Calm, clear, and vibrant.'}
                                </p>
                            </div>
                        </div>

                        {/* Action Bar */}
                        <div className="w-full max-w-sm mx-auto mb-8 relative z-20">
                            <LiquidCard className="rounded-[30px] p-2 flex items-center justify-between pl-6 pr-2 gap-4" delay={600}>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">جاهز للانطلاق</span>
                                    <span className="text-sm font-semibold text-gray-700">اضغط للبدء</span>
                                </div>
                                <LiquidButton 
                                    onClick={handleComplete}
                                    primary
                                    className="h-14 px-8 rounded-[24px] font-bold text-base shadow-xl"
                                >
                                    {t.start}
                                </LiquidButton>
                            </LiquidCard>
                        </div>
                    </div>
                )}

            </div>

            <style>{`
                @keyframes floatUp {
                    from { opacity: 0; transform: translate3d(0, 30px, 0) scale3d(0.95, 0.95, 1); }
                    to { opacity: 1; transform: translate3d(0, 0, 0) scale3d(1, 1, 1); }
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translate3d(${isRTL ? '-30px' : '30px'}, 0, 0); }
                    to { opacity: 1; transform: translate3d(0, 0, 0); }
                }
                @keyframes blob {
                    0% { transform: translate3d(0px, 0px, 0) scale3d(1, 1, 1); }
                    33% { transform: translate3d(30px, -50px, 0) scale3d(1.1, 1.1, 1); }
                    66% { transform: translate3d(-20px, 20px, 0) scale3d(0.9, 0.9, 1); }
                    100% { transform: translate3d(0px, 0px, 0) scale3d(1, 1, 1); }
                }
                @keyframes shimmer {
                    0% { transform: translate3d(-100%, 0, 0); }
                    100% { transform: translate3d(100%, 0, 0); }
                }
            `}</style>
        </div>
    );
};

export default WelcomeScreen;
