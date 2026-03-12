
import React, { useState, useRef } from 'react';
import { Search, ChevronLeft, ChevronRight, Share, Book, Copy, RotateCw, X, Lock, Type, Globe, Map, Cloud, Video } from 'lucide-react';

const BrowserApp: React.FC = () => {
    // Using a special Google URL that often permits iframing for demo purposes
    // fallback to Bing if needed, but this offers a better "browser" feel if it works.
    const HOME_URL = 'about:blank'; 
    
    const BOOKMARKS = [
        { name: 'Google', url: 'https://www.google.com/webhp?igu=1', icon: <Globe size={24} className="text-blue-500" />, color: 'bg-blue-50' },
        { name: 'Bing', url: 'https://www.bing.com/search?q=welcome', icon: <Search size={24} className="text-teal-600" />, color: 'bg-teal-50' },
        { name: 'Wikipedia', url: 'https://en.m.wikipedia.org', icon: <Book size={24} className="text-gray-700" />, color: 'bg-gray-100' },
        { name: 'Maps', url: 'https://www.openstreetmap.org/export/embed.html', icon: <Map size={24} className="text-green-600" />, color: 'bg-green-50' },
        { name: 'Weather', url: 'https://embed.windy.com', icon: <Cloud size={24} className="text-sky-500" />, color: 'bg-sky-50' },
        { name: 'YouTube', url: 'https://www.youtube.com/embed?listType=playlist&list=PLU8gbH_OJMTeFpxNO88yxC94JjK_A9Yk9', icon: <Video size={24} className="text-red-500" />, color: 'bg-red-50' },
    ];

    const [currentUrl, setCurrentUrl] = useState(HOME_URL);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [history, setHistory] = useState<string[]>([HOME_URL]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const isHome = currentUrl === HOME_URL;

    const handleNavigate = (e: React.FormEvent) => {
        e.preventDefault();
        if (iframeRef.current) {
            iframeRef.current.blur();
        }
        setIsFocused(false);

        let target = inputValue.trim();
        if (!target) return;

        // Smart URL handling
        if (!target.includes('.') || target.includes(' ')) {
             // Search: Use Google with igu=1 for better embed support
             target = `https://www.google.com/search?igu=1&q=${encodeURIComponent(target)}`;
        } else {
            // Domain
            if (!target.startsWith('http://') && !target.startsWith('https://')) {
                target = 'https://' + target;
            }
        }

        navigateTo(target);
    };

    const navigateTo = (url: string) => {
        setIsLoading(true);
        setCurrentUrl(url);
        setInputValue(url === HOME_URL ? '' : url);
        
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(url);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    };

    const handleRefresh = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isHome) return;
        setIsLoading(true);
        if (iframeRef.current) {
            iframeRef.current.src = currentUrl;
        }
    };

    const goBack = () => {
        if (historyIndex > 0) {
            const prevUrl = history[historyIndex - 1];
            setHistoryIndex(historyIndex - 1);
            setCurrentUrl(prevUrl);
            setInputValue(prevUrl === HOME_URL ? '' : prevUrl);
            if (prevUrl !== HOME_URL) setIsLoading(true);
        }
    };

    const goForward = () => {
        if (historyIndex < history.length - 1) {
            const nextUrl = history[historyIndex + 1];
            setHistoryIndex(historyIndex + 1);
            setCurrentUrl(nextUrl);
            setInputValue(nextUrl === HOME_URL ? '' : nextUrl);
            if (nextUrl !== HOME_URL) setIsLoading(true);
        }
    };

    const goHome = () => {
        navigateTo(HOME_URL);
    };

    const handleIframeLoad = () => {
        setIsLoading(false);
    };

    return (
        <div className="h-full bg-white flex flex-col pt-10 pb-6 relative font-sans">
            
            {/* Top Toolbar (Address Bar) */}
            <div className="px-4 py-2 bg-white/95 backdrop-blur-md border-b border-gray-100 z-20">
                <form 
                    onSubmit={handleNavigate} 
                    className={`flex items-center h-10 bg-gray-100 rounded-xl px-3 transition-all duration-300 ${isFocused ? 'ring-2 ring-blue-500/30 bg-white shadow-sm' : ''}`}
                >
                    <div className="text-gray-400 mr-2">
                        <Lock size={14} />
                    </div>

                    <input 
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        className={`flex-1 bg-transparent outline-none text-[15px] ${isFocused ? 'text-left' : 'text-center'} text-black placeholder-gray-400 font-normal truncate`}
                        placeholder={isHome ? "Search or enter URL" : ""}
                        dir="ltr"
                        autoCapitalize="off"
                        autoComplete="off"
                    />

                    <div className="flex items-center gap-2 ml-2">
                        {inputValue && (
                            <button type="button" onClick={() => setInputValue('')} className="text-gray-400 hover:text-gray-600">
                                <X size={16} className="bg-gray-200 rounded-full p-0.5" />
                            </button>
                        )}
                        {!isHome && (
                            <button type="button" onClick={handleRefresh} className="text-gray-400 hover:text-gray-600">
                                <RotateCw size={16} />
                            </button>
                        )}
                    </div>
                </form>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] w-full overflow-hidden">
                    {isLoading && (
                        <div className="h-full bg-blue-500 animate-[loading_1.5s_ease-in-out_infinite] w-1/3"></div>
                    )}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-white relative overflow-hidden">
                {isHome ? (
                    <div className="w-full h-full flex flex-col items-center justify-center px-8 animate-in fade-in zoom-in-95 duration-700">
                        <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center shadow-sm mb-6 border border-gray-100">
                            <Globe size={48} className="text-blue-500/80" />
                        </div>
                        <h1 className="text-2xl font-semibold text-gray-900 mb-2 tracking-tight">متصفح فارغ</h1>
                        <p className="text-sm text-gray-400 text-center max-w-[200px] leading-relaxed">
                            ابدأ تصفح الويب بإدخال عنوان في شريط البحث أعلاه
                        </p>
                    </div>
                ) : (
                    <iframe
                        ref={iframeRef}
                        src={currentUrl}
                        className="w-full h-full border-none bg-white"
                        onLoad={handleIframeLoad}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                        title="Browser"
                        referrerPolicy="no-referrer"
                    />
                )}
            </div>

            {/* Bottom Toolbar */}
            <div className="h-12 bg-white/95 backdrop-blur border-t border-gray-100 flex items-center justify-around px-4 text-blue-500 z-20">
                <button 
                    onClick={goBack} 
                    disabled={historyIndex === 0} 
                    className={`p-2 transition-all ${historyIndex === 0 ? 'text-gray-200' : 'active:scale-90 active:opacity-50'}`}
                >
                    <ChevronLeft size={24} strokeWidth={2} />
                </button>
                
                <button 
                    onClick={goForward} 
                    disabled={historyIndex === history.length - 1} 
                    className={`p-2 transition-all ${historyIndex === history.length - 1 ? 'text-gray-200' : 'active:scale-90 active:opacity-50'}`}
                >
                    <ChevronRight size={24} strokeWidth={2} />
                </button>
                
                <button className="p-2 active:scale-90 active:opacity-50 text-blue-500" onClick={goHome}>
                    <Share size={22} strokeWidth={2} />
                </button>
                
                <button className="p-2 active:scale-90 active:opacity-50 text-blue-500">
                    <Book size={22} strokeWidth={2} />
                </button>
                
                <button className="p-2 active:scale-90 active:opacity-50 text-blue-500">
                    <Copy size={22} strokeWidth={2} />
                </button>
            </div>

            <style>{`
                @keyframes loading {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(300%); }
                }
            `}</style>
        </div>
    );
};

export default BrowserApp;
