import React, { useState, useRef, useEffect } from 'react';
import { Check, X, ZoomIn, Move, Sparkles } from 'lucide-react';

interface IconEditorProps {
    imageSrc: string;
    onSave: (resultDataUrl: string) => void;
    onCancel: () => void;
    borderRadius: string; // To show preview mask
}

const FILTERS = [
    { name: 'أصلي', value: 'none' },
    { name: 'رمادي', value: 'grayscale(100%)' },
    { name: 'ساطع', value: 'brightness(120%) contrast(110%)' },
    { name: 'دافئ', value: 'sepia(40%)' },
    { name: 'بارد', value: 'hue-rotate(180deg) opacity(0.9)' },
    { name: 'عكس', value: 'invert(100%)' },
    { name: 'تشبع', value: 'saturate(200%)' },
];

const IconEditor: React.FC<IconEditorProps> = ({ imageSrc, onSave, onCancel, borderRadius }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    
    // Editor State
    const [scale, setScale] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [filter, setFilter] = useState(FILTERS[0].value);
    const [isDragging, setIsDragging] = useState(false);
    const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const img = new Image();
        img.src = imageSrc;
        img.onload = () => {
            setImage(img);
            // Center image initially
            setPosition({ x: 0, y: 0 });
        };
    }, [imageSrc]);

    // Draw Loop
    useEffect(() => {
        if (!canvasRef.current || !image) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Background fill (optional, for transparent images)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        
        // Translate to center
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.translate(position.x, position.y);
        ctx.scale(scale, scale);
        
        // Apply Filter
        ctx.filter = filter;

        // Draw Image centered
        ctx.drawImage(
            image, 
            -image.width / 2, 
            -image.height / 2, 
            image.width, 
            image.height
        );

        ctx.restore();

    }, [image, scale, position, filter]);

    const handleSave = () => {
        if (canvasRef.current) {
            onSave(canvasRef.current.toDataURL('image/png'));
        }
    };

    // Pan Handlers
    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        setLastPos({ x: clientX, y: clientY });
    };

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        
        const dx = clientX - lastPos.x;
        const dy = clientY - lastPos.y;
        
        setPosition(prev => ({ x: prev.x + dx, y: prev.y + dy }));
        setLastPos({ x: clientX, y: clientY });
    };

    const handleMouseUp = () => setIsDragging(false);

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-[#1c1c1e] w-full max-w-sm rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">
                
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-white/5">
                    <button onClick={onCancel} className="p-2 bg-gray-700/50 rounded-full text-white hover:bg-red-500/50 transition-colors">
                        <X size={20} />
                    </button>
                    <span className="text-white font-bold">تعديل الأيقونة</span>
                    <button onClick={handleSave} className="p-2 bg-blue-500 rounded-full text-white hover:bg-blue-400 transition-colors">
                        <Check size={20} />
                    </button>
                </div>

                {/* Canvas Area */}
                <div className="relative h-[300px] flex items-center justify-center bg-[#121212] overflow-hidden">
                    {/* Grid Pattern Background */}
                    <div className="absolute inset-0 opacity-20" 
                        style={{ 
                            backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', 
                            backgroundSize: '20px 20px' 
                        }}>
                    </div>

                    <canvas 
                        ref={canvasRef}
                        width={256}
                        height={256}
                        className="cursor-move touch-none shadow-2xl relative z-10"
                        style={{ 
                            width: '200px', 
                            height: '200px',
                            borderRadius: borderRadius, // Visual preview only
                            boxShadow: '0 0 0 2px rgba(255,255,255,0.2), 0 20px 50px rgba(0,0,0,0.5)'
                        }}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleMouseDown}
                        onTouchMove={handleMouseMove}
                        onTouchEnd={handleMouseUp}
                    />
                    
                    <div className="absolute bottom-2 text-[10px] text-gray-500 flex items-center gap-1 pointer-events-none">
                        <Move size={12}/> اسحب لتحريك الصورة
                    </div>
                </div>

                {/* Controls */}
                <div className="p-5 flex flex-col gap-5">
                    
                    {/* Zoom Slider */}
                    <div className="flex items-center gap-3">
                        <ZoomIn size={18} className="text-gray-400" />
                        <input 
                            type="range" min="0.1" max="3" step="0.1"
                            value={scale}
                            onChange={(e) => setScale(parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-gray-700 rounded-full appearance-none accent-blue-500"
                        />
                        <span className="text-xs text-gray-400 w-8">{scale}x</span>
                    </div>

                    {/* Filters */}
                    <div>
                        <div className="flex items-center gap-2 mb-3 text-gray-400 text-xs font-bold">
                            <Sparkles size={14} />
                            <span>الفلاتر</span>
                        </div>
                        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                            {FILTERS.map(f => (
                                <button
                                    key={f.name}
                                    onClick={() => setFilter(f.value)}
                                    className={`min-w-[60px] h-[60px] rounded-xl flex flex-col items-center justify-center gap-1 border-2 transition-all
                                        ${filter === f.value ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700 bg-gray-800'}`}
                                >
                                    <div 
                                        className="w-6 h-6 rounded-full bg-cover"
                                        style={{ 
                                            backgroundImage: `url(${imageSrc})`, 
                                            filter: f.value 
                                        }}
                                    />
                                    <span className="text-[10px] text-gray-300">{f.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default IconEditor;