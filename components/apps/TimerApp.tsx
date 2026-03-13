
import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Flag, RotateCcw } from 'lucide-react';
import { playSound } from '../../utils/SoundManager';

interface TimerAppProps {
    isRunning: boolean;
    startTime: number | null;
    accumulated: number;
    laps: number[];
    onStart: () => void;
    onPause: () => void;
    onLap: () => void;
    onReset: () => void;
}

const TimerApp: React.FC<TimerAppProps> = ({ isRunning, startTime, accumulated, laps, onStart, onPause, onLap, onReset }) => {
    
    // Local state for smooth UI updates (60fps)
    const [displayTime, setDisplayTime] = useState(accumulated);
    const rafRef = useRef<number>();

    useEffect(() => {
        if (isRunning && startTime) {
            const loop = () => {
                const now = Date.now();
                setDisplayTime(accumulated + (now - startTime));
                rafRef.current = requestAnimationFrame(loop);
            };
            rafRef.current = requestAnimationFrame(loop);
        } else {
            // When stopped, just show the frozen accumulated time
            setDisplayTime(accumulated);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        }

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isRunning, startTime, accumulated]);

    const formatTime = (ms: number) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const centiseconds = Math.floor((ms % 1000) / 10);

        return {
            main: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
            sub: `.${centiseconds.toString().padStart(2, '0')}`
        };
    };

    const timeObj = formatTime(displayTime);

    // Calculate rotation for analog hand (60 seconds = 360 degrees)
    const rotation = (displayTime % 60000) / 60000 * 360;

    return (
        <div className="h-full bg-black text-white flex flex-col font-sans relative overflow-hidden" dir="ltr">
            {/* Header */}
            <div className="pt-12 px-6 pb-4 flex justify-center items-center">
                <h1 className="text-xl font-bold">ساعة الإيقاف</h1>
            </div>

            <div className="flex-1 flex flex-col">
                
                {/* Analog/Digital Display */}
                <div className="h-[40%] flex flex-col items-center justify-center relative my-4">
                    {/* Analog Ticks */}
                    <div className="absolute w-64 h-64 rounded-full border-2 border-gray-800 flex items-center justify-center">
                        {[...Array(60)].map((_, i) => (
                            <div 
                                key={i}
                                className={`absolute top-0 w-[1px] ${i % 5 === 0 ? 'h-3 bg-gray-400' : 'h-1.5 bg-gray-700'}`}
                                style={{ transform: `rotate(${i * 6}deg)`, transformOrigin: 'center 128px' }}
                            />
                        ))}
                        {/* Second Hand */}
                        <div 
                            className="absolute top-0 w-[2px] h-[128px] bg-orange-500 origin-bottom"
                            style={{ transform: `rotate(${rotation}deg) translate3d(0, -50%, 0)` }}
                        >
                            <div className="absolute bottom-0 left-[-3px] w-2 h-2 bg-orange-500 rounded-full"></div>
                        </div>
                    </div>

                    {/* Digital Readout */}
                    <div className="z-10 flex items-baseline font-mono tracking-tighter mt-8">
                        <span className="text-6xl font-light">{timeObj.main}</span>
                        <span className="text-3xl text-gray-400 w-12">{timeObj.sub}</span>
                    </div>
                </div>

                {/* Controls Area */}
                <div className="h-[120px] flex justify-between items-center px-8 relative z-20">
                    {/* Left Button: Lap or Reset */}
                    <button 
                        onClick={() => {
                            if (isRunning) onLap();
                            else onReset();
                            playSound('tap');
                        }}
                        className={`w-20 h-20 rounded-full flex items-center justify-center border-[2px] transition-all active:scale-95
                            ${isRunning 
                                ? 'bg-gray-800/50 border-gray-800 text-gray-300' 
                                : 'bg-gray-800/50 border-gray-800 text-white'}`}
                    >
                        {isRunning ? <span className="text-sm font-medium">جولة</span> : <span className="text-sm font-medium">إعادة</span>}
                    </button>

                    {/* Page Indicator (Visual) */}
                    <div className="flex gap-1.5 opacity-30">
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>

                    {/* Right Button: Start or Stop */}
                    <button 
                        onClick={() => {
                            if (isRunning) onPause();
                            else onStart();
                            playSound('tap');
                        }}
                        className={`w-20 h-20 rounded-full flex items-center justify-center border-[2px] transition-all active:scale-95
                            ${isRunning 
                                ? 'bg-red-900/30 border-red-900/50 text-red-500' 
                                : 'bg-green-900/30 border-green-900/50 text-green-500'}`}
                    >
                        {isRunning ? <span className="text-sm font-medium">إيقاف</span> : <span className="text-sm font-medium">بدء</span>}
                    </button>
                </div>

                {/* Laps List */}
                <div className="flex-1 overflow-y-auto border-t border-gray-900 px-4 custom-scrollbar">
                    <div className="flex flex-col-reverse w-full">
                        {laps.map((lapTime, index) => {
                            const formatted = formatTime(lapTime);
                            return (
                                <div key={index} className="flex justify-between items-center py-3 border-b border-gray-900 text-sm">
                                    <span className="text-gray-400">جولة {index + 1}</span>
                                    <span className="font-mono text-white">{formatted.main}{formatted.sub}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Tab Bar */}
            <div className="h-20 bg-[#121212] border-t border-gray-800 flex justify-around items-start pt-3 shrink-0">
                {['World Clock', 'Alarm', 'Stopwatch', 'Timer'].map((tab, i) => (
                    <div key={tab} className={`flex flex-col items-center gap-1 ${tab === 'Stopwatch' ? 'text-orange-500' : 'text-gray-500'}`}>
                        <div className="w-6 h-6 bg-current opacity-20 rounded-md"></div>
                        <span className="text-[10px] font-medium">{tab}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TimerApp;
