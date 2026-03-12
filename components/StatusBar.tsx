
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BatterySettings } from '../types';

interface StatusBarProps {
    lightMode?: boolean;
    isOpen?: boolean;
    batterySettings?: BatterySettings;
    isDynamicIslandExpanded?: boolean;
}

const StatusBar: React.FC<StatusBarProps> = ({ lightMode, isOpen, batterySettings, isDynamicIslandExpanded }) => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const d = new Date();
            setTime(d.getHours().toString().padStart(2, '0') + ":" + d.getMinutes().toString().padStart(2, '0'));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const textColor = lightMode ? 'text-black' : 'text-white';

    return (
        <div 
            className={`absolute top-0 w-full flex justify-between items-center px-6 pt-3 pb-2 ${textColor} z-[400] transition-colors duration-300 select-none pointer-events-none font-sans`}
            style={{ textShadow: lightMode ? 'none' : '0 1px 2px rgba(0,0,0,0.1)' }}
        >
            {/* Time (Left) */}
            <motion.div 
                layoutId="cc-clock"
                className={`text-[15px] font-semibold tracking-wide w-[60px] transition-opacity duration-300 ${isDynamicIslandExpanded ? 'opacity-0' : 'opacity-100'}`}
            >
                {time}
            </motion.div>

            {/* Right Side Icons */}
            <div className={`flex items-center gap-2.5 transition-opacity duration-300 ${isDynamicIslandExpanded ? 'opacity-0' : 'opacity-100'}`} dir="ltr">
                {/* Battery Section */}
                <div className="flex items-center gap-1.5 ml-1">
                    <span className="text-[13px] font-semibold">{batterySettings?.level || 85}%</span>
                    
                    {/* One UI / HyperOS Style Battery Icon */}
                    <div className={`w-[24px] h-[11px] border-[1.5px] ${lightMode ? 'border-black/50' : 'border-white/50'} rounded-[3px] relative flex items-center p-[1px]`}>
                        <div className={`h-full rounded-[1.5px] ${lightMode ? 'bg-black' : 'bg-white'}`} style={{ width: `${batterySettings?.level || 85}%` }}></div>
                        {/* Battery Nub */}
                        <div className={`absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[4px] rounded-r-[1px] ${lightMode ? 'bg-black/50' : 'bg-white/50'}`}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatusBar;
