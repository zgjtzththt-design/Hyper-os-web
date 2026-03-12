
import React, { useState } from 'react';
import { HardDrive, Trash2, Save, RotateCcw, Settings, Terminal, Power, Globe } from 'lucide-react';

interface TwrpScreenProps {
    onRebootSystem: () => void;
}

const TwrpScreen: React.FC<TwrpScreenProps> = ({ onRebootSystem }) => {
    const [activeMenu, setActiveMenu] = useState('main');
    const [sliderValue, setSliderValue] = useState(0);
    const [log, setLog] = useState<string[]>([]);

    const addToLog = (msg: string) => {
        setLog(prev => [...prev, `> ${msg}`]);
    };

    const handleReboot = () => {
        addToLog("Rebooting system...");
        setTimeout(onRebootSystem, 1000);
    };

    const renderButton = (label: string, icon: any, onClick: () => void, color = "bg-[#424242]") => (
        <button 
            onClick={onClick}
            className={`${color} w-full aspect-square rounded-md border-[2px] border-[#666] flex flex-col items-center justify-center gap-2 active:bg-[#666] transition-colors shadow-lg`}
        >
            {React.createElement(icon, { size: 32, className: "text-[#a0a0a0]" })}
            <span className="text-[#e0e0e0] font-bold text-xs uppercase">{label}</span>
        </button>
    );

    const RebootMenu = () => (
        <div className="flex-1 flex flex-col p-4 gap-4">
            <h2 className="text-white text-xl font-bold border-b border-gray-600 pb-2 mb-2">Reboot</h2>
            <button onClick={handleReboot} className="bg-[#424242] p-4 rounded border border-[#666] text-white font-bold active:bg-[#666]">System</button>
            <button className="bg-[#424242] p-4 rounded border border-[#666] text-white font-bold active:bg-[#666]">Power Off</button>
            <button className="bg-[#424242] p-4 rounded border border-[#666] text-white font-bold active:bg-[#666]">Recovery</button>
            <button className="bg-[#424242] p-4 rounded border border-[#666] text-white font-bold active:bg-[#666]">Bootloader</button>
            <button onClick={() => setActiveMenu('main')} className="mt-auto bg-[#333] p-3 rounded border border-[#555] text-white">Back</button>
        </div>
    );

    return (
        <div className="absolute inset-0 z-[500] bg-black flex flex-col font-sans select-none">
            {/* Top Bar */}
            <div className="bg-[#212121] h-14 flex items-center px-4 border-b-4 border-[#33b5e5] justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#33b5e5] rounded-full flex items-center justify-center font-bold text-black text-xs">TW</div>
                    <span className="text-[#33b5e5] font-bold text-lg">Team Win Recovery Project</span>
                </div>
                <div className="text-[#33b5e5] font-mono text-xs">
                    3.7.0_12-0
                    <br/>
                    85%
                </div>
            </div>

            {/* Main Content Area */}
            {activeMenu === 'main' ? (
                <div className="flex-1 bg-[#000] p-6 flex flex-col">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        {renderButton("Install", HardDrive, () => addToLog("Install selected"))}
                        {renderButton("Wipe", Trash2, () => addToLog("Wipe selected"))}
                        {renderButton("Backup", Save, () => addToLog("Backup selected"))}
                        {renderButton("Restore", RotateCcw, () => addToLog("Restore selected"))}
                        {renderButton("Mount", HardDrive, () => addToLog("Mount selected"))}
                        {renderButton("Settings", Settings, () => addToLog("Settings selected"))}
                        {renderButton("Advanced", Terminal, () => addToLog("Advanced selected"))}
                        {renderButton("Reboot", Power, () => setActiveMenu('reboot'))}
                    </div>
                </div>
            ) : activeMenu === 'reboot' ? (
                <RebootMenu />
            ) : null}

            {/* Console / Log Area */}
            <div className="h-32 bg-[#212121] border-t border-[#444] p-2 font-mono text-[10px] text-gray-400 overflow-y-auto">
                <div className="text-[#33b5e5]">Running OpenRecovery Script...</div>
                <div className="text-green-500">Done.</div>
                {log.map((l, i) => <div key={i}>{l}</div>)}
            </div>

            {/* Bottom Slider Area */}
            <div className="h-16 bg-[#333] border-t border-[#555] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="flex gap-2 opacity-30">
                        <span className="text-white text-xs font-bold animate-pulse"> {'>'} </span>
                        <span className="text-white text-xs font-bold animate-pulse delay-75"> {'>'} </span>
                        <span className="text-white text-xs font-bold animate-pulse delay-150"> {'>'} </span>
                    </div>
                </div>
                
                {/* Visual Slider */}
                <div className="w-3/4 h-10 bg-[#212121] rounded-full relative flex items-center border border-[#444]">
                    <div className="absolute left-1 w-12 h-8 bg-[#33b5e5] rounded-full flex items-center justify-center shadow-lg">
                        <Settings size={16} className="text-black animate-spin duration-[5000ms]" />
                    </div>
                    <span className="w-full text-center text-[#888] text-xs font-bold pl-8">Swipe to Unlock</span>
                </div>
            </div>
            
            {/* Navbar Keys */}
            <div className="h-12 bg-black flex justify-around items-center border-t border-[#333]">
                <button className="text-gray-500 active:text-white"><RotateCcw size={20}/></button>
                <button className="text-gray-500 active:text-white" onClick={() => setActiveMenu('main')}><Globe size={20}/></button> {/* Home Icon */}
                <button className="text-gray-500 active:text-white"><Terminal size={20}/></button>
            </div>
        </div>
    );
};

export default TwrpScreen;
