
import React, { useState } from 'react';
import { Phone, Delete } from 'lucide-react';
import { playSound } from '../../utils/SoundManager';
import { PhoneAppProps } from '../../types';

const PhoneApp: React.FC<PhoneAppProps> = ({ darkMode }) => {
    const [number, setNumber] = useState('');
    const [calling, setCalling] = useState(false);

    const handlePress = (val: string) => {
        playSound('dtmf'); // Using DTMF sound for dialing
        if (number.length < 13) setNumber(prev => prev + val);
    };

    const handleDelete = () => {
        playSound('keyboard');
        setNumber(prev => prev.slice(0, -1));
    };

    const handleCall = () => {
        if (number.length > 0) {
            playSound('tap');
            setCalling(true);
            setTimeout(() => {
                setCalling(false);
                setNumber('');
            }, 3000);
        }
    };

    const bgClass = darkMode ? 'bg-black' : 'bg-white';
    const textClass = darkMode ? 'text-white' : 'text-gray-900';
    const keyBg = darkMode ? 'bg-[#333] active:bg-[#555]' : 'bg-gray-100 active:bg-gray-300';
    const keyText = darkMode ? 'text-white' : 'text-black';
    const tabBarBg = darkMode ? 'bg-[#1c1c1e] border-white/10' : 'bg-gray-50 border-gray-200';

    if (calling) {
        return (
            <div className="h-full bg-gradient-to-b from-slate-800 to-slate-900 flex flex-col items-center justify-between py-20 text-white">
                <div className="flex flex-col items-center mt-12">
                    <div className="w-24 h-24 rounded-full bg-gray-500 mb-6 flex items-center justify-center text-4xl">👤</div>
                    <h2 className="text-3xl font-light">{number}</h2>
                    <p className="mt-2 text-gray-300">جاري الاتصال...</p>
                </div>
                <div className="flex gap-16">
                    <button onClick={() => setCalling(false)} className="w-20 h-20 rounded-full bg-red-500 flex items-center justify-center">
                        <Phone size={32} className="rotate-[135deg]" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`h-full flex flex-col pt-12 ${bgClass}`}>
            {/* Display */}
            <div className="flex-1 flex flex-col items-center justify-center px-6">
                <h1 className={`text-4xl font-light h-12 transition-all ${textClass}`}>
                    {number}
                </h1>
                {number && (
                    <button onClick={handleDelete} className="text-blue-500 text-sm mt-2">
                        حذف
                    </button>
                )}
            </div>

            {/* Keypad */}
            <div className="pb-12 px-8">
                <div className="grid grid-cols-3 gap-x-6 gap-y-4 mb-6">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
                        <button 
                            key={key}
                            onClick={() => handlePress(key)}
                            className={`w-16 h-16 rounded-full flex flex-col items-center justify-center mx-auto transition-colors ${keyBg}`}
                        >
                            <span className={`text-2xl font-medium ${keyText}`}>{key}</span>
                            {/* Subtext purely visual for realism */}
                            {key === '2' && <span className="text-[9px] text-gray-500 -mt-1 font-bold">ABC</span>}
                            {key === '3' && <span className="text-[9px] text-gray-500 -mt-1 font-bold">DEF</span>}
                        </button>
                    ))}
                </div>
                <div className="flex justify-center mt-4">
                    <button 
                        onClick={handleCall}
                        className="w-16 h-16 rounded-full bg-green-500 active:bg-green-600 flex items-center justify-center text-white shadow-lg transition-transform active:scale-95"
                    >
                        <Phone size={28} fill="currentColor" />
                    </button>
                </div>
            </div>
            
            {/* Tab Bar */}
            <div className={`h-20 border-t flex justify-around items-start pt-3 ${tabBarBg}`}>
                <div className="flex flex-col items-center text-blue-500">
                    <div className="w-6 h-6 bg-current rounded-full mb-1 opacity-20"></div>
                    <span className="text-[10px] font-bold">مفضلة</span>
                </div>
                <div className="flex flex-col items-center text-gray-400">
                    <div className="w-6 h-6 bg-current rounded-full mb-1 opacity-20"></div>
                    <span className="text-[10px] font-bold">حديثة</span>
                </div>
                 <div className="flex flex-col items-center text-blue-500">
                    <div className="w-6 h-6 rounded-full mb-1 flex items-center justify-center">
                        <div className="grid grid-cols-3 gap-[1px] w-4">
                            {[...Array(9)].map((_, i) => <div key={i} className="w-1 h-1 bg-blue-500 rounded-[1px]"></div>)}
                        </div>
                    </div>
                    <span className="text-[10px] font-bold">لوحة</span>
                </div>
            </div>
        </div>
    );
};

export default PhoneApp;
