
import React, { useEffect, useLayoutEffect, useState, useRef } from 'react';
import { AppConfig, IconStyleName, AnimationSettings } from '../types';
import { ICON_STYLES } from '../constants';

interface AppWindowProps {
    app: AppConfig;
    originRect: DOMRect;
    onClose: () => void;
    isClosing: boolean;
    iconStyle: IconStyleName;
    animationSettings: AnimationSettings;
    iconScale: number;
    iconBorderRadius?: number;
    containerScale?: number;
    navMode?: 'gestures' | 'buttons';
}

const AppWindow: React.FC<AppWindowProps> = ({ app, originRect, onClose, isClosing, iconStyle, animationSettings, iconScale, iconBorderRadius, containerScale = 1, navMode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const iconContainerRef = useRef<HTMLDivElement>(null); 
    const iconBgRef = useRef<HTMLDivElement>(null); 
    const iconFgRef = useRef<HTMLDivElement>(null); 
    const iconImageRef = useRef<HTMLDivElement>(null); 
    
    const [showContent, setShowContent] = useState(false);
    const [isAppReady, setIsAppReady] = useState(false); // New: Tracks if app should be "running"
    const [isAnimating, setIsAnimating] = useState(true);
    const [shouldBounce, setShouldBounce] = useState(false); 
    
    const currentStyle = ICON_STYLES.find(s => s.name === iconStyle) || ICON_STYLES[0];
    const bgClass = app.color.startsWith('bg-') ? app.color : undefined;
    const initialBgColor = !app.color.startsWith('bg-') ? app.color : undefined;
    const isColorOSMode = animationSettings.name?.includes('ColorOS');
    const closeStyle = animationSettings.appCloseStyle || 'morph';
    const bgSize = currentStyle.zoom ? `${currentStyle.zoom}%` : 'cover';

    const getIconRadiusInPx = () => {
        if (iconBorderRadius !== undefined) return iconBorderRadius;
        const val = currentStyle.borderRadius;
        if (val.includes('%')) return (parseFloat(val) / 100) * originRect.width; 
        return parseFloat(val);
    };

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        if (isClosing) {
            setIsAnimating(true);
            setShowContent(false); 
            setIsAppReady(false); // Freeze immediately on exit
            
            if (isColorOSMode || closeStyle === 'samsung_squash') {
                setTimeout(() => setShouldBounce(true), animationSettings.duration * 1000);
            }
        } else {
            setIsAnimating(true); 
            // We show the "shell" immediately, but not the "logic"
            setShowContent(true); 
            
            timer = setTimeout(() => {
                setIsAnimating(false);
                setIsAppReady(true); // Start app logic only after animation completes
            }, animationSettings.duration * 1000);
        }
        return () => clearTimeout(timer);
    }, [animationSettings.duration, isClosing, isColorOSMode, closeStyle]);

    useLayoutEffect(() => {
        if (!ref.current) return;
        const el = ref.current;
        const screenEl = el.closest('.bg-black') || document.body;
        const screenRect = screenEl.getBoundingClientRect();
        
        // Deltas (Adjusted for Container Scale)
        const scaleX = originRect.width / screenRect.width;
        const scaleY = originRect.height / screenRect.height;
        const translateX = (originRect.left - screenRect.left) / containerScale;
        const translateY = (originRect.top - screenRect.top) / containerScale;

        // Safety Check for Invalid Rects (prevents crashes/glitches)
        if (!scaleX || !scaleY || !isFinite(scaleX) || !isFinite(scaleY)) {
            if (isClosing) {
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ease`;
                    el.style.opacity = '0';
                    el.style.transform = 'scale3d(0.8, 0.8, 1)';
                });
            } else {
                // Fallback open animation
                el.style.transition = 'none';
                el.style.opacity = '0';
                el.style.transform = 'scale3d(0.8, 0.8, 1)';
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    el.style.opacity = '1';
                    el.style.transform = 'scale3d(1, 1, 1)';
                });
            }
            return;
        }

        // Correction Scale for Content (Aspect Ratio Fix for Logo)
        // Crucial: This prevents the icon from 'shrinking' or squashing during transition
        let correctionScaleY = scaleX / scaleY; 
        if (!isFinite(correctionScaleY)) correctionScaleY = 1;

        // Border Radius Correction (Adjusted for Container Scale)
        const iconRadius = animationSettings.initialBorderRadius ?? getIconRadiusInPx();
        const startRadiusX = iconRadius / (scaleX * containerScale);
        const startRadiusY = iconRadius / (scaleY * containerScale);
        
        const iconStateBorderRadius = `${startRadiusX}px / ${startRadiusY}px`;
        const windowStateBorderRadius = `${animationSettings.mainBorderRadius ?? animationSettings.windowBorderRadius ?? 48}px`;

        if (isClosing) {
            // CLOSING ANIMATION
            el.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotate(0.001deg)';
            el.style.borderRadius = windowStateBorderRadius;
            el.style.opacity = '1';
            
            if (iconImageRef.current) {
                iconImageRef.current.style.transition = 'none';
                iconImageRef.current.style.transform = (animationSettings.iconZoomEnabled ?? true) ? 'scale3d(1.8, 1.8, 1) rotate(0.001deg)' : 'scale3d(1, 1, 1) rotate(0.001deg)';
            }

            if (closeStyle === 'fade') {
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ease`;
                    el.style.opacity = '0';
                    const s = animationSettings.appCloseScale || 0.9;
                    el.style.transform = `scale3d(${s}, ${s}, 1) rotate(0.001deg)`;
                });
            } else if (closeStyle === 'scale') {
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    el.style.opacity = '0';
                    const s = animationSettings.appCloseScale || 0.5;
                    el.style.transform = `scale3d(${s}, ${s}, 1) rotate(0.001deg)`;
                });
            } else if (closeStyle === 'ORX') {
                // ORX Closing: translateY(-150px) scale(0.01) opacity(0)
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    el.style.opacity = '0';
                    el.style.transform = 'translate3d(0, -150px, 0) scale3d(0.01, 0.01, 1) rotate(0.001deg)';
                });
            } else {
                // MORPH LOGIC (Standard iOS style)
                if (iconContainerRef.current) {
                    iconContainerRef.current.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)'; 
                    iconContainerRef.current.style.opacity = '1';
                }

                requestAnimationFrame(() => {
                    const transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}, border-radius ${animationSettings.duration}s ${animationSettings.bezier}, opacity ${animationSettings.duration}s ease`;
                    el.style.transition = transition;
                    el.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale3d(${scaleX}, ${scaleY}, 1) rotate(0.001deg)`;
                    el.style.borderRadius = iconStateBorderRadius;
                    
                    if (iconContainerRef.current) {
                        iconContainerRef.current.style.transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                        // Apply aspect correction to the icon container so it doesn't look squashed
                        iconContainerRef.current.style.transform = `scale3d(1, ${correctionScaleY}, 1) rotate(0.001deg)`;
                    }

                    if (iconImageRef.current) {
                        iconImageRef.current.style.transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                        iconImageRef.current.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)';
                    }
                });
            }

        } else {
            // OPENING ANIMATION
            
            if (closeStyle === 'fade') {
                el.style.transition = 'none';
                const s = animationSettings.appCloseScale || 0.9;
                el.style.transform = `scale3d(${s}, ${s}, 1) rotate(0.001deg)`;
                el.style.opacity = '0';
                el.style.borderRadius = windowStateBorderRadius;
                
                el.getBoundingClientRect(); // Force Reflow
                
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ease`;
                    el.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)';
                    el.style.opacity = '1';
                });
                return;
            } else if (closeStyle === 'scale') {
                el.style.transition = 'none';
                const s = animationSettings.appCloseScale || 0.5;
                el.style.transform = `scale3d(${s}, ${s}, 1) rotate(0.001deg)`;
                el.style.opacity = '0';
                el.style.borderRadius = windowStateBorderRadius;
                
                el.getBoundingClientRect(); // Force Reflow
                
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    el.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)';
                    el.style.opacity = '1';
                });
                return;
            } else if (closeStyle === 'ORX') {
                // ORX Opening: translateY(-150px) scale(0.01) opacity(0) -> translate3d(0, 0, 0) scale(1) opacity(1)
                el.style.transition = 'none';
                el.style.transform = 'translate3d(0, -150px, 0) scale3d(0.01, 0.01, 1) rotate(0.001deg)';
                el.style.opacity = '0';
                el.style.borderRadius = windowStateBorderRadius;
                
                el.getBoundingClientRect(); // Force Reflow
                
                requestAnimationFrame(() => {
                    el.style.transition = `opacity ${animationSettings.duration}s ease, transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    el.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotate(0.001deg)';
                    el.style.opacity = '1';
                });
                return;
            }

            // MORPH LOGIC (Standard iOS style)
            el.style.transition = 'none';
            el.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale3d(${scaleX}, ${scaleY}, 1) rotate(0.001deg)`;
            el.style.borderRadius = iconStateBorderRadius;
            el.style.opacity = '1';

            if (iconContainerRef.current) {
                iconContainerRef.current.style.transition = 'none';
                iconContainerRef.current.style.transform = `scale3d(1, ${correctionScaleY}, 1) rotate(0.001deg)`;
            }

            if (iconImageRef.current) {
                iconImageRef.current.style.transition = 'none';
                iconImageRef.current.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)';
            }

            el.getBoundingClientRect(); // Force Reflow

            requestAnimationFrame(() => {
                const transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}, border-radius ${animationSettings.duration}s ${animationSettings.bezier}`;
                el.style.transition = transition;
                el.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotate(0.001deg)';
                el.style.borderRadius = windowStateBorderRadius;

                if (iconContainerRef.current) {
                    iconContainerRef.current.style.transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    iconContainerRef.current.style.transform = 'scale3d(1, 1, 1) rotate(0.001deg)';
                }

                if (iconImageRef.current) {
                    iconImageRef.current.style.transition = `transform ${animationSettings.duration}s ${animationSettings.bezier}`;
                    iconImageRef.current.style.transform = (animationSettings.iconZoomEnabled ?? true) ? 'scale3d(1.8, 1.8, 1) rotate(0.001deg)' : 'scale3d(1, 1, 1) rotate(0.001deg)';
                }
            });
        }

    }, [isClosing, originRect, animationSettings, iconBorderRadius, isColorOSMode, closeStyle]); 

    const smoothness = animationSettings.smoothnessLevel || 50;
    const engine = animationSettings.processingEngine || 'medium';
    
    const renderingProps: React.CSSProperties = {};
    
    // Base Smoothness Logic
    renderingProps.backfaceVisibility = 'hidden';
    renderingProps.WebkitBackfaceVisibility = 'hidden';
    renderingProps.WebkitFontSmoothing = 'antialiased';
    renderingProps.imageRendering = 'auto';

    if (smoothness >= 60 || engine === 'medium') {
        renderingProps.willChange = 'transform, opacity';
        renderingProps.transformStyle = 'preserve-3d';
        renderingProps.WebkitTransformStyle = 'preserve-3d';
    }
    if (smoothness >= 90 || engine === 'heavy' || engine === 'ultra') {
        renderingProps.contain = 'layout style paint';
        renderingProps.willChange = 'transform, opacity, border-radius';
    }

    // Force GPU Acceleration based on Engine
    if (engine === 'medium') {
        renderingProps.backfaceVisibility = 'hidden';
    } else if (engine === 'heavy') {
        renderingProps.backfaceVisibility = 'hidden';
        renderingProps.perspective = '1000px';
    } else if (engine === 'ultra') {
        renderingProps.backfaceVisibility = 'hidden';
        renderingProps.perspective = '2000px';
        renderingProps.transformStyle = 'preserve-3d';
    }

    return (
        <div 
            ref={ref}
            className={`app-win overflow-hidden ${bgClass || 'bg-white'} ${isAnimating ? '' : 'shadow-2xl'}`}
            style={{ 
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                zIndex: 250, transformOrigin: 'top left',
                backgroundColor: isClosing ? initialBgColor : '#ffffff',
                pointerEvents: (isClosing || isAnimating) ? 'none' : 'auto',
                ...renderingProps
            }}
        >
            {/* Flattened Icon Layer for better performance (صندوق واحد خفيف) */}
            <div 
                ref={iconContainerRef}
                className={`absolute inset-0 pointer-events-none origin-center flex items-center justify-center ${shouldBounce ? 'animate-bounce-layer' : ''}`}
                style={{ 
                    opacity: (isAppReady && !isClosing) ? 0 : 1, 
                    transition: 'opacity 0.3s ease-in-out',
                    willChange: 'transform'
                }}
            >
                <div 
                    ref={iconImageRef} 
                    className="w-full h-full bg-white bg-center bg-no-repeat"
                    style={{ 
                        // Show icon only when closing to maintain morph effect back to home
                        backgroundImage: isClosing ? `url(${app.icon})` : 'none',
                        backgroundSize: bgSize,
                        backgroundColor: '#ffffff',
                        imageRendering: 'auto',
                        WebkitBackfaceVisibility: 'hidden',
                        backfaceVisibility: 'hidden'
                    }}
                />
            </div>

            {/* App UI Content Layer */}
            <div 
                className="w-full h-full flex flex-col relative bg-inherit z-10"
                style={{ 
                    opacity: isAppReady ? 1 : 0,
                    transform: isAppReady ? 'scale3d(1, 1, 1)' : `scale3d(${animationSettings.appLaunchScale ?? animationSettings.appOpenScale ?? 0.8}, ${animationSettings.appLaunchScale ?? animationSettings.appOpenScale ?? 0.8}, 1)`,
                    transition: `opacity 0.3s ease-out, transform ${animationSettings.duration}s ${animationSettings.bezier}`,
                    pointerEvents: isAppReady ? 'auto' : 'none',
                    // Performance optimization: skip rendering/layout when not ready
                    contentVisibility: isAppReady ? 'visible' : 'hidden'
                }}
            >
                {/* Performance Rule: Mount component ONLY when animation completes, Unmount immediately when closing */}
                {isAppReady && app.component}
                
                {/* Opening Flash Effect */}
                {animationSettings.appOpeningFlashEnabled && !isClosing && (
                    <div 
                        className="absolute inset-0 bg-white pointer-events-none z-[300]"
                        style={{
                            opacity: isAppReady ? 0 : 0.8,
                            transition: `opacity ${animationSettings.duration * 0.8}s ease-out`
                        }}
                    />
                )}
            </div>
            
            <style>{`
                @keyframes bounce-layer {
                    0% { transform: scale3d(1, 1, 1); }
                    30% { transform: scale3d(1.1, 0.9, 1); }
                    60% { transform: scale3d(0.95, 1.05, 1); }
                    100% { transform: scale3d(1, 1, 1); }
                }
                .animate-bounce-layer { animation: bounce-layer 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
            `}</style>
        </div>
    );
};

export default React.memo(AppWindow);
