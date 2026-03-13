
import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw, ZoomIn, Settings2, Loader2, Aperture } from 'lucide-react';
import { playSound } from '../../utils/SoundManager';

const CameraApp: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
    const [zoom, setZoom] = useState(1);
    const [resolution, setResolution] = useState<'HD' | 'FHD' | '4K'>('HD');
    const [isBooting, setIsBooting] = useState(true);
    const [focusPoint, setFocusPoint] = useState<{ x: number, y: number } | null>(null);

    useEffect(() => {
        if (focusPoint) {
            const timer = setTimeout(() => setFocusPoint(null), 1500);
            return () => clearTimeout(timer);
        }
    }, [focusPoint]);

    const handleViewfinderClick = (e: React.MouseEvent | React.TouchEvent) => {
        if (isBooting || hasPermission === false) return;
        
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        
        setFocusPoint({ x, y });
        playSound('tap');
    };

    useEffect(() => {
        // Boot delay logic
        const bootTimer = setTimeout(() => {
            setIsBooting(false);
        }, 3000);

        return () => clearTimeout(bootTimer);
    }, []);

    useEffect(() => {
        let stream: MediaStream | null = null;
        let isMounted = true;

        const startCamera = async () => {
            if (isBooting) return; // Don't start camera stream while booting

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                console.error("Media devices API not available");
                if (isMounted) setHasPermission(false);
                return;
            }

            try {
                // Determine constraints based on resolution setting
                let targetWidth, targetHeight;
                switch (resolution) {
                    case '4K': targetWidth = 3840; targetHeight = 2160; break;
                    case 'FHD': targetWidth = 1920; targetHeight = 1080; break;
                    case 'HD': default: targetWidth = 1280; targetHeight = 720; break;
                }

                // Try with specific constraints first
                let newStream: MediaStream;
                try {
                     newStream = await navigator.mediaDevices.getUserMedia({
                        video: { 
                            facingMode: facingMode,
                            width: { ideal: targetHeight }, // Swap for portrait orientation preference
                            height: { ideal: targetWidth }
                        }
                    });
                } catch (constraintError) {
                    console.warn("Failed to get camera with specific constraints, retrying with basic config...", constraintError);
                    // Fallback to basic configuration if high resolution is not supported
                    newStream = await navigator.mediaDevices.getUserMedia({
                        video: { facingMode: facingMode }
                    });
                }

                if (!isMounted) {
                    newStream.getTracks().forEach(track => track.stop());
                    return;
                }

                stream = newStream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setHasPermission(true);
                }
            } catch (err) {
                console.error("Camera error:", err);
                if (isMounted) setHasPermission(false);
            }
        };

        if (!isBooting) {
            startCamera();
        }

        return () => {
            isMounted = false;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [facingMode, resolution, isBooting]);

    const toggleCamera = () => {
        setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    };

    const toggleResolution = () => {
        setResolution(prev => {
            if (prev === 'HD') return 'FHD';
            if (prev === 'FHD') return '4K';
            return 'HD';
        });
    };

    const handleCapture = () => {
        // Play shutter sound (using 'success' as a placeholder for shutter sound)
        playSound('success');
        
        // Visual flash effect could be added here
    };

    return (
        <div className="flex flex-col h-full bg-black text-white relative">
            {/* Top Controls */}
            <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/50 to-transparent">
                <button onClick={toggleResolution} className="px-2 py-1 bg-black/40 backdrop-blur rounded-full text-xs font-bold border border-white/20">
                    {resolution}
                </button>
                <Settings2 size={20} className="text-white" />
            </div>

            {/* Viewfinder / Loading Screen */}
            <div 
                className="flex-1 relative overflow-hidden bg-black flex items-center justify-center cursor-crosshair"
                onClick={handleViewfinderClick}
                onTouchStart={handleViewfinderClick}
            >
                {isBooting ? (
                    <div className="flex flex-col items-center gap-4 animate-pulse">
                        <Aperture size={48} className="text-gray-500 animate-spin duration-[3000ms]" />
                    </div>
                ) : (
                    <>
                        {hasPermission === false && (
                            <div className="text-center px-6">
                                <p className="mb-2">الكاميرا غير متاحة</p>
                                <p className="text-xs text-gray-400">يرجى السماح بالوصول للكاميرا أو التحقق من الجهاز</p>
                                <div className="mt-4 w-full h-48 bg-gray-800 rounded-xl flex items-center justify-center">
                                    <span className="text-4xl">📷</span>
                                </div>
                            </div>
                        )}
                        <video 
                            ref={videoRef}
                            autoPlay 
                            playsInline 
                            muted 
                            className={`w-full h-full object-cover transition-all duration-700 ${hasPermission === false ? 'hidden' : 'opacity-100'}`}
                            style={{ transform: `scale3d(${zoom}, ${zoom}, 1)`, animation: 'fadeIn 0.5s ease-in' }}
                        />

                        {/* Focus Indicator */}
                        {focusPoint && (
                            <div 
                                className="absolute border-2 border-yellow-400 w-16 h-16 -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-focus-pulse z-20"
                                style={{ left: focusPoint.x, top: focusPoint.y }}
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1 bg-yellow-400"></div>
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-1 bg-yellow-400"></div>
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0.5 bg-yellow-400"></div>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-0.5 bg-yellow-400"></div>
                            </div>
                        )}
                        
                        {/* Zoom Indicator */}
                        {hasPermission !== false && (
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/30 backdrop-blur-md rounded-full px-4 py-1 animate-in slide-in-from-bottom duration-500">
                                <span className={`text-xs font-bold ${zoom === 1 ? 'text-yellow-400' : 'text-white'}`}>1x</span>
                                <input 
                                    type="range" 
                                    min="1" 
                                    max="3" 
                                    step="0.1" 
                                    value={zoom} 
                                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                                    className="w-24 h-1 bg-white/50 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                                />
                                <span className={`text-xs font-bold ${zoom === 3 ? 'text-yellow-400' : 'text-white'}`}>3x</span>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Bottom Controls */}
            <div className="h-32 bg-black/80 backdrop-blur-md pb-8 px-8 flex items-center justify-between">
                <div className="w-12 h-12 bg-gray-800 rounded-lg overflow-hidden border border-gray-600">
                    <img src="https://picsum.photos/200/200" alt="Last" className="w-full h-full object-cover opacity-50" />
                </div>

                <div 
                    onClick={handleCapture}
                    className="w-16 h-16 rounded-full border-4 border-white p-1 cursor-pointer active:scale-95 transition-transform"
                >
                    <div className="w-full h-full bg-white rounded-full"></div>
                </div>

                <button onClick={toggleCamera} className="w-12 h-12 flex items-center justify-center bg-gray-800/50 rounded-full backdrop-blur text-white active:rotate-180 transition-transform duration-500">
                    <RefreshCw size={24} />
                </button>
            </div>
        </div>
    );
};

export default CameraApp;
