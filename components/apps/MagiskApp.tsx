
import React, { useState, useEffect } from 'react';
import { RotateCw, Settings, Shield, FileText, LayoutGrid, Power, ChevronRight, Menu, Loader2, CheckCircle2, AlertCircle, Info, Battery, BatteryCharging } from 'lucide-react';

interface MagiskAppProps {
    onRebootRecovery: () => void;
}

const MagiskApp: React.FC<MagiskAppProps> = ({ onRebootRecovery }) => {
    const [activeTab, setActiveTab] = useState('home');
    const [showRebootMenu, setShowRebootMenu] = useState(false);
    const [rebooting, setRebooting] = useState(false);
    const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
    const [isCharging, setIsCharging] = useState(false);

    useEffect(() => {
        if ('getBattery' in navigator) {
            (navigator as any).getBattery().then((battery: any) => {
                const updateBattery = () => {
                    setBatteryLevel(Math.round(battery.level * 100));
                    setIsCharging(battery.charging);
                };
                updateBattery();
                battery.addEventListener('levelchange', updateBattery);
                battery.addEventListener('chargingchange', updateBattery);
            });
        }
    }, []);

    const handleRebootClick = () => {
        setShowRebootMenu(!showRebootMenu);
    };

    const handleRebootAction = () => {
        setRebooting(true);
        setShowRebootMenu(false);
        setTimeout(() => {
            onRebootRecovery();
        }, 2000);
    };

    if (rebooting) {
        return (
            <div className="h-full bg-[#1a1c18] text-[#e2e3dc] flex flex-col items-center justify-center gap-6 animate-in fade-in duration-500">
                <div className="relative">
                    <div className="absolute inset-0 bg-[#b1d18a] blur-2xl opacity-20 animate-pulse"></div>
                    <Loader2 size={64} className="animate-spin text-[#b1d18a] relative z-10" />
                </div>
                <div className="flex flex-col items-center gap-2">
                    <span className="text-2xl font-bold tracking-tight">جاري إعادة التشغيل</span>
                    <span className="text-[#c2c9bd] text-sm">يرجى الانتظار لحظة...</span>
                </div>
            </div>
        );
    }

    const NavButton = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => {
        const isActive = activeTab === id;
        return (
            <button 
                onClick={() => setActiveTab(id)} 
                className="flex flex-col items-center gap-1 group relative py-2 flex-1"
            >
                <div className={`
                    px-5 py-1 rounded-full transition-all duration-300 flex items-center justify-center
                    ${isActive ? 'bg-[#386a20] text-[#ffffff]' : 'text-[#c2c9bd] group-hover:bg-[#43493e]/50'}
                `}>
                    <Icon size={22} className={isActive ? 'scale-110' : ''} />
                </div>
                <span className={`text-[11px] font-medium transition-colors ${isActive ? 'text-[#e2e3dc]' : 'text-[#c2c9bd]'}`}>
                    {label}
                </span>
            </button>
        );
    };

    return (
        <div className="h-full bg-[#1a1c18] text-[#e2e3dc] font-sans flex flex-col relative overflow-hidden">
            {/* Header - Material 3 Large Top App Bar Style */}
            <div className="px-6 pt-10 pb-6 flex flex-col gap-4 z-20">
                <div className="flex justify-between items-center">
                    <button className="p-2 rounded-full hover:bg-[#43493e] transition-colors">
                        <Menu size={24} />
                    </button>
                    <div className="flex items-center gap-2 relative">
                        {/* Battery Indicator in Header */}
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2e312c] rounded-full border border-[#43493e] mr-2">
                            {isCharging ? <BatteryCharging size={14} className="text-[#b1d18a]" /> : <Battery size={14} className="text-[#c2c9bd]" />}
                            <span className="text-xs font-bold">{batteryLevel !== null ? `${batteryLevel}%` : '--%'}</span>
                        </div>

                        <button 
                            onClick={handleRebootClick} 
                            className="bg-[#b1d18a] text-[#193700] rounded-2xl p-3 shadow-lg active:scale-95 transition-all hover:shadow-[#b1d18a]/20 hover:shadow-xl"
                        >
                            <RotateCw size={22} />
                        </button>
                        <button className="p-2 rounded-full hover:bg-[#43493e] transition-colors">
                            <Settings size={24} />
                        </button>

                        {/* Reboot Menu Modal-like */}
                        {showRebootMenu && (
                            <>
                                <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowRebootMenu(false)}></div>
                                <div className="absolute top-14 right-0 bg-[#2e312c] rounded-[2rem] shadow-2xl border border-[#43493e] w-56 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 z-50 p-2">
                                    <div className="px-4 py-2 text-[10px] font-bold text-[#b1d18a] uppercase tracking-wider">خيارات الطاقة</div>
                                    <button className="w-full text-right px-4 py-3 hover:bg-[#43493e] rounded-2xl transition-colors text-sm flex items-center justify-between">
                                        إعادة تشغيل <Power size={16} className="opacity-50" />
                                    </button>
                                    <button className="w-full text-right px-4 py-3 hover:bg-[#43493e] rounded-2xl transition-colors text-sm flex items-center justify-between">
                                        إيقاف التشغيل <Power size={16} className="opacity-50" />
                                    </button>
                                    <button 
                                        onClick={handleRebootAction}
                                        className="w-full text-right px-4 py-3 bg-[#386a20]/20 hover:bg-[#386a20]/40 rounded-2xl transition-colors text-sm text-[#b1d18a] font-bold flex items-center justify-between"
                                    >
                                        الريكفري <RotateCw size={16} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-[#e2e3dc]">Magisk</h1>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 pb-28 space-y-4">
                
                {/* Status Section */}
                <div className="grid grid-cols-1 gap-4">
                    {/* Magisk Card */}
                    <div className="bg-[#2e312c] rounded-[2.5rem] p-6 shadow-sm border border-[#43493e] relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#b1d18a] opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity"></div>
                        
                        <div className="flex items-center gap-5 mb-6">
                            <div className="w-16 h-16 bg-[#1a1c18] rounded-[1.5rem] flex items-center justify-center border border-[#43493e] shadow-inner">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png" className="w-10 h-10" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-xl">Magisk</h3>
                                    <CheckCircle2 size={18} className="text-[#b1d18a]" />
                                </div>
                                <p className="text-[#c2c9bd] text-sm mt-0.5">مثبت: <span className="text-[#e2e3dc] font-medium">26.1 (26100)</span></p>
                            </div>
                        </div>
                        
                        <div className="flex gap-3">
                            <button className="flex-1 bg-[#386a20] text-[#ffffff] py-4 rounded-[1.25rem] text-sm font-bold shadow-lg shadow-[#386a20]/20 active:scale-[0.98] transition-all">
                                تحديث النظام
                            </button>
                            <button 
                                onClick={handleRebootAction}
                                className="px-6 bg-[#43493e] text-[#e2e3dc] py-4 rounded-[1.25rem] text-sm font-bold active:scale-[0.98] transition-all border border-[#555c4f] flex items-center justify-center gap-2"
                            >
                                <RotateCw size={18} />
                                إعادة تشغيل
                            </button>
                        </div>
                    </div>

                    {/* App Card */}
                    <div className="bg-[#2e312c] rounded-[2.5rem] p-6 shadow-sm border border-[#43493e]">
                        <div className="flex items-center gap-5 mb-6">
                            <div className="w-16 h-16 bg-[#1a1c18] rounded-[1.5rem] flex items-center justify-center border border-[#43493e]">
                                <LayoutGrid size={32} className="text-[#b1d18a] opacity-40" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-xl">التطبيق</h3>
                                <p className="text-[#c2c9bd] text-sm mt-0.5">الإصدار: <span className="text-[#e2e3dc] font-medium">26.1 (26100)</span></p>
                            </div>
                        </div>
                        
                        <button className="w-full bg-[#43493e] text-[#e2e3dc] py-4 rounded-[1.25rem] text-sm font-bold active:scale-[0.98] transition-all border border-[#555c4f]">
                            إعدادات التطبيق
                        </button>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#2e312c] p-5 rounded-[2rem] border border-[#43493e] flex flex-col gap-3">
                        <div className="w-10 h-10 bg-[#386a20]/20 rounded-2xl flex items-center justify-center text-[#b1d18a]">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p className="text-[#c2c9bd] text-xs font-medium uppercase tracking-wider">Ramdisk</p>
                            <p className="text-xl font-bold text-[#e2e3dc]">نعم</p>
                        </div>
                    </div>
                    <div className="bg-[#2e312c] p-5 rounded-[2rem] border border-[#43493e] flex flex-col gap-3">
                        <div className="w-10 h-10 bg-[#386a20]/20 rounded-2xl flex items-center justify-center text-[#b1d18a]">
                            <RotateCw size={20} />
                        </div>
                        <div>
                            <p className="text-[#c2c9bd] text-xs font-medium uppercase tracking-wider">Zygisk</p>
                            <p className="text-xl font-bold text-[#e2e3dc]">مفعل</p>
                        </div>
                    </div>
                    {/* Battery Status Card */}
                    <div className="bg-[#2e312c] p-5 rounded-[2rem] border border-[#43493e] flex flex-col gap-3 col-span-2">
                        <div className="flex justify-between items-center">
                            <div className="w-10 h-10 bg-[#386a20]/20 rounded-2xl flex items-center justify-center text-[#b1d18a]">
                                {isCharging ? <BatteryCharging size={20} /> : <Battery size={20} />}
                            </div>
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${isCharging ? 'bg-[#b1d18a]/20 text-[#b1d18a]' : 'bg-[#43493e] text-[#c2c9bd]'}`}>
                                {isCharging ? 'جاري الشحن' : 'على البطارية'}
                            </span>
                        </div>
                        <div>
                            <p className="text-[#c2c9bd] text-xs font-medium uppercase tracking-wider">حالة البطارية</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-bold text-[#e2e3dc]">{batteryLevel !== null ? `${batteryLevel}%` : '--%'}</p>
                                <div className="flex-1 h-2 bg-[#43493e] rounded-full mb-2 overflow-hidden">
                                    <div 
                                        className="h-full bg-[#b1d18a] transition-all duration-1000" 
                                        style={{ width: `${batteryLevel || 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-[#b1d18a]/10 border border-[#b1d18a]/20 p-5 rounded-[2rem] flex items-start gap-4">
                    <Info size={20} className="text-[#b1d18a] mt-1 shrink-0" />
                    <p className="text-sm text-[#c2c9bd] leading-relaxed">
                        جهازك محمي بواسطة Magisk. يمكنك إدارة صلاحيات الجذر والوحدات البرمجية من القائمة أدناه.
                    </p>
                </div>

            </div>

            {/* Bottom Navigation - Material 3 Style */}
            <div className="h-24 bg-[#1a1c18]/80 backdrop-blur-xl flex justify-around items-center px-4 absolute bottom-0 w-full z-30 border-t border-[#43493e]/30">
                <NavButton id="home" icon={LayoutGrid} label="الرئيسية" />
                <NavButton id="su" icon={Shield} label="الجذر" />
                <NavButton id="log" icon={FileText} label="السجلات" />
                <NavButton id="modules" icon={LayoutGrid} label="الإضافات" />
            </div>
        </div>
    );
};

export default MagiskApp;
