
import React, { useState } from 'react';
import { Search, Rocket, Gamepad2, LayoutGrid, Star, Loader2 } from 'lucide-react';
import { STORE_APPS, TRANSLATIONS } from '../../constants';
import { StoreItem, LanguageCode, StoreAppProps } from '../../types';

const StoreApp: React.FC<StoreAppProps> = ({ installedAppIds, onInstall, onOpenApp, language, darkMode, onOpenExternal }) => {
    const [activeTab, setActiveTab] = useState<'today' | 'games' | 'apps' | 'search'>('today');
    const [search, setSearch] = useState('');
    const [loadingApps, setLoadingApps] = useState<Record<string, boolean>>({});
    
    const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

    // Styles
    const bgClass = darkMode ? 'bg-black' : 'bg-white';
    const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
    const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
    const searchBg = darkMode ? 'bg-[#1c1c1e] focus:bg-[#2c2c2e]' : 'bg-gray-100 focus:bg-gray-200';
    const cardBg = darkMode ? 'bg-[#1c1c1e]' : 'bg-gray-800';
    const navBg = darkMode ? 'bg-[#1c1c1e]/90 border-white/10' : 'bg-white/90 border-gray-200';

    // Simulated Install Delay
    const handleInstallClick = (appId: string) => {
        setLoadingApps(prev => ({ ...prev, [appId]: true }));
        setTimeout(() => {
            onInstall(appId);
            setLoadingApps(prev => ({ ...prev, [appId]: false }));
        }, 1500);
    };

    const getFeaturedApp = () => STORE_APPS.find(a => a.id === 'spotify') || STORE_APPS[0];
    const getGameOfTheDay = () => STORE_APPS.find(a => a.id === 'flappy') || STORE_APPS[4];

    // Filter Logic
    const getFilteredApps = (category?: string) => {
        let apps = STORE_APPS;
        if (category) {
            if (category === 'Games') apps = apps.filter(a => a.category === 'Games');
            else apps = apps.filter(a => a.category !== 'Games');
        }
        if (search) {
            apps = apps.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));
        }
        return apps;
    };

    const renderAppList = (apps: StoreItem[]) => (
        <div className="flex flex-col gap-6 pb-24">
            {apps.map(app => {
                const isInstalled = installedAppIds.includes(app.id);
                const isLoading = loadingApps[app.id];

                return (
                    <div key={app.id} className="flex items-center gap-4">
                        <img src={app.icon} alt={app.name} className="w-16 h-16 rounded-[14px] shadow-sm border border-gray-100/10 object-cover" />
                        
                        <div className="flex-1 min-w-0">
                            <h3 className={`font-semibold truncate ${textPrimary}`}>{app.name}</h3>
                            <p className={`text-xs truncate ${textSecondary}`}>{app.description}</p>
                            <div className="flex gap-1 mt-1">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${darkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>{app.category}</span>
                            </div>
                        </div>

                        <button 
                            onClick={() => isInstalled ? onOpenApp(app.id) : handleInstallClick(app.id)}
                            disabled={isLoading}
                            className={`rounded-full px-5 py-1.5 text-xs font-bold transition-all active:scale-95 min-w-[70px] flex justify-center
                                ${isInstalled 
                                    ? (darkMode ? 'bg-gray-800 text-gray-400 border border-gray-700' : 'bg-gray-100 text-gray-400 border border-gray-200')
                                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'}`}
                        >
                            {isLoading ? <Loader2 size={14} className="animate-spin"/> : (isInstalled ? t.open : t.install)}
                        </button>
                    </div>
                );
            })}
             {apps.length === 0 && (
                <div className="text-center py-10 text-gray-400">
                    No results found.
                </div>
            )}
        </div>
    );

    return (
        <div className={`h-full flex flex-col relative overflow-hidden ${bgClass}`}>
            
            {/* Main Scrollable Content */}
            <div className="flex-1 overflow-y-auto pt-10 px-5 no-scrollbar">
                
                {/* Header Title based on Tab */}
                <div className="flex justify-between items-end mb-4">
                    <h1 className={`text-3xl font-bold tracking-tight ${textPrimary}`}>
                        {activeTab === 'today' && 'Today'}
                        {activeTab === 'games' && 'Games'}
                        {activeTab === 'apps' && 'Apps'}
                        {activeTab === 'search' && 'Search'}
                    </h1>
                    {activeTab !== 'search' && (
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden mb-1">
                            <img src="https://ui-avatars.com/api/?name=User&background=007AFF&color=fff" alt="Profile" />
                        </div>
                    )}
                </div>

                {/* Content based on Tab */}
                {activeTab === 'today' && (
                    <div className="flex flex-col gap-8 pb-24">
                        <p className="text-gray-400 text-sm font-semibold uppercase -mt-4 mb-2">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric'})}
                        </p>

                        {/* Featured Card 1 (Spotify) */}
                        <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden shadow-xl group cursor-pointer" onClick={() => onOpenExternal('https://open.spotify.com')}>
                            <img src="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Music" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                                <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                                    <span className="text-xs font-bold uppercase opacity-80 mb-1 block">APP OF THE DAY</span>
                                    <h2 className="text-3xl font-bold mb-2">Music for Everyone</h2>
                                    <p className="text-sm opacity-90 line-clamp-2">Listen to millions of songs and podcasts on Spotify.</p>
                                </div>
                            </div>
                        </div>

                         {/* Featured Card 2 (Game) */}
                         <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden shadow-lg group cursor-pointer" onClick={() => setActiveTab('games')}>
                            <img src="https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gaming" />
                            <div className="absolute inset-0 bg-black/30">
                                <div className="absolute top-0 left-0 p-6 text-white">
                                    <span className="text-xs font-bold uppercase opacity-90 mb-1 block">NOW TRENDING</span>
                                    <h2 className="text-2xl font-bold">Retro Gaming</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'games' && renderAppList(getFilteredApps('Games'))}
                
                {activeTab === 'apps' && renderAppList(getFilteredApps('Apps'))}

                {activeTab === 'search' && (
                    <div className="pb-24">
                        <div className="relative mb-6">
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
                                <Search size={18} />
                            </div>
                            <input 
                                type="text" 
                                placeholder="Games, Apps, Stories..." 
                                value={search}
                                autoFocus
                                onChange={(e) => setSearch(e.target.value)}
                                className={`w-full rounded-xl py-3 pl-10 pr-4 text-base outline-none transition-colors ${searchBg} ${textPrimary}`}
                            />
                        </div>
                        {renderAppList(getFilteredApps())}
                    </div>
                )}

            </div>

            {/* Bottom Navigation Bar */}
            <div className={`h-[85px] backdrop-blur-xl border-t absolute bottom-0 w-full flex justify-around pt-3 pb-8 z-20 ${navBg}`}>
                <NavButton 
                    active={activeTab === 'today'} 
                    onClick={() => setActiveTab('today')} 
                    icon={LayoutGrid} 
                    label="Today" 
                />
                <NavButton 
                    active={activeTab === 'games'} 
                    onClick={() => setActiveTab('games')} 
                    icon={Gamepad2} 
                    label="Games" 
                />
                <NavButton 
                    active={activeTab === 'apps'} 
                    onClick={() => setActiveTab('apps')} 
                    icon={Rocket} 
                    label="Apps" 
                />
                <NavButton 
                    active={activeTab === 'search'} 
                    onClick={() => setActiveTab('search')} 
                    icon={Search} 
                    label="Search" 
                />
            </div>
        </div>
    );
};

const NavButton = ({ active, onClick, icon: Icon, label }: any) => (
    <button 
        onClick={onClick}
        className={`flex flex-col items-center gap-1 w-16 transition-colors ${active ? 'text-blue-500' : 'text-gray-400 hover:text-gray-500'}`}
    >
        <Icon size={24} strokeWidth={active ? 2.5 : 2} fill={active ? "currentColor" : "none"} className={active ? "scale-105" : ""} />
        <span className="text-[10px] font-medium">{label}</span>
    </button>
);

export default StoreApp;
