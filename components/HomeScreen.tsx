
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AppConfig, IconStyleName, HomeScreenAnimationSettings, WidgetType, CustomIconMap, Folder, AnimationSettings } from '../types';
import { ICON_STYLES, WALLPAPERS, HOME_THEMES, ICONS } from '../constants';
import { CloudSun, Clock, X, Plus, Image as ImageIcon, LayoutGrid, Maximize, Upload, RefreshCw, PenTool, Check, ChevronDown, Palette, Type, Ghost, Minus, Layers, Aperture, Grid3X3, Activity, Settings2 } from 'lucide-react';
import IconEditor from './IconEditor';
import { playSound } from '../utils/SoundManager';

interface HomeScreenProps {
    homeGrid: (string | null)[];
    dockGrid: (string | null)[];
    folders: Record<string, Folder>;
    setHomeGrid: (grid: (string | null)[]) => void;
    setDockGrid: (grid: (string | null)[]) => void;
    setFolders: (folders: Record<string, Folder>) => void;
    allAppsMap: Record<string, AppConfig>;
    
    onOpenApp: (app: AppConfig, rect: DOMRect) => void;
    iconStyle: IconStyleName;
    activeAppId: string | null;
    isClosing: boolean;
    iconScale: number;
    iconBorderRadius?: number; 
    isHidden: boolean; 
    isUnlocking: boolean;
    animationSettings: HomeScreenAnimationSettings;
    devAnimationSettings?: AnimationSettings; // New Prop for Developer Settings
    
    // Edit Mode Props
    isEditing: boolean;
    setIsEditing: (val: boolean) => void;
    widgets: WidgetType[];
    onToggleWidget: (w: WidgetType) => void;
    setWallpaper: (url: string) => void;
    setIconStyle: (style: IconStyleName) => void;
    setIconScale: (scale: number) => void;
    setIconBorderRadius: (radius: number) => void;
    onReset: () => void;
    customIcons: CustomIconMap;
    setCustomIcons: (icons: CustomIconMap) => void;
    
    // New Props
    hideLabels?: boolean;
    setHideLabels?: (val: boolean) => void;
    fakeApps?: Record<string, string>;
    onAddFakeApp?: (originalId: string) => void;
    onUninstallApp?: (appId: string) => void;
    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
    navMode?: 'gestures' | 'buttons';
    setNavMode?: (mode: 'gestures' | 'buttons') => void;
    frameWidth?: number;
    setFrameWidth?: (width: number) => void;
    frameHeight?: number;
    setFrameHeight?: (height: number) => void;
    onDoubleTap?: () => void;
}

const FolderIconRenderer = ({ folder, allAppsMap, fakeApps }: { folder: Folder, allAppsMap: Record<string, AppConfig>, fakeApps?: Record<string, string> }) => (
    <div className="w-full h-full bg-white/20 backdrop-blur-md rounded-[inherit] p-1.5 grid grid-cols-3 gap-1 overflow-hidden border border-white/10">
        {folder.apps.slice(0, 9).map(appId => {
            const app = allAppsMap[appId];
            if (!app) return <div key={appId} className="w-full h-full bg-white/40 rounded-[4px]" style={{ borderRadius: '25%' }} />;
            const isFake = fakeApps && fakeApps[appId];
            return (
                <img key={appId} src={app.icon} className={`w-full h-full object-cover rounded-[4px] ${isFake ? 'grayscale' : ''}`} style={{ borderRadius: '25%' }}/>
            );
        })}
    </div>
);

interface IconItemProps {
    id: string | null;
    index: number;
    isDock: boolean;
    isEditing: boolean;
    isHidden: boolean;
    isUnlocking: boolean;
    isActive: boolean;
    isClosing: boolean;
    isDraggingSource: boolean;
    isDragOver: boolean;
    iconScale: number;
    effectiveBorderRadius: string;
    currentStyle: any;
    bgSize: string;
    hideLabels: boolean;
    parallaxX: number;
    parallaxY: number;
    animationSettings: HomeScreenAnimationSettings;
    devAnimationSettings?: AnimationSettings;
    gridCols: number;
    bounceTrigger: number;
    item: any;
    isFake: boolean;
    isSettings: boolean;
    fakeApps?: Record<string, string>;
    allAppsMap: Record<string, AppConfig>;
    onItemClick: (e: React.MouseEvent<HTMLDivElement>, id: string | null) => void;
    onIconTouchStart: (e: React.TouchEvent, index: number, isDock: boolean, id: string | null) => void;
    onDragStart: (e: React.DragEvent, index: number, isDock: boolean) => void;
    onDragEnter: (e: React.DragEvent, index: number, isDock: boolean) => void;
    onDragEnd: () => void;
    onDragOver: (e: React.DragEvent, index: number, isDock: boolean) => void;
    onUninstallApp?: (appId: string) => void;
}

const IconItem: React.FC<IconItemProps> = React.memo(({
    id, index, isDock, isEditing, isHidden, isUnlocking, isActive, isClosing,
    isDraggingSource, isDragOver, iconScale, effectiveBorderRadius, currentStyle, bgSize,
    hideLabels, parallaxX, parallaxY, animationSettings, devAnimationSettings, gridCols,
    bounceTrigger, item, isFake, isSettings, fakeApps, allAppsMap, onItemClick, onIconTouchStart,
    onDragStart, onDragEnter, onDragEnd, onDragOver, onUninstallApp
}) => {
    const config = item?.data as any;
    const isFolder = item?.type === 'folder';

    const getStyles = () => {
        const startScale = animationSettings.scaleIn !== undefined ? animationSettings.scaleIn : 0.8;
        const unlockType = devAnimationSettings?.unlockAnimationType || 'slide_up';

        if (isHidden) {
            let initialTransform = `scale3d(${startScale}, ${startScale}, 1) translate3d(0, ${animationSettings.translateY}px, 0) rotate(0.001deg)`;
            if (unlockType === 'fade') initialTransform = 'scale3d(1, 1, 1) translate3d(0, 0, 0) rotate(0.001deg)';
            if (unlockType === 'zoom') initialTransform = 'scale3d(0.5, 0.5, 1) translate3d(0, 0, 0) rotate(0.001deg)';
            
            return { 
                transform: initialTransform, 
                opacity: 0,
                filter: 'none', 
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in',
                willChange: 'transform, opacity',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden'
            };
        }

        if (isUnlocking) {
            const col = index % gridCols;
            const row = Math.floor(index / gridCols);
            const centerCol = (gridCols - 1) / 2;
            const staggerDelay = devAnimationSettings?.iconStaggerDelay !== undefined ? devAnimationSettings.iconStaggerDelay : 30;
            const delayBase = isDock ? 250 : (row * staggerDelay) + (Math.abs(col - centerCol) * (staggerDelay / 2));
            const stagger = delayBase;
            
            const smoothness = devAnimationSettings?.smoothnessLevel || 50;
            const engine = devAnimationSettings?.processingEngine || 'medium';
            const renderingProps: React.CSSProperties = {
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                WebkitTransformStyle: 'preserve-3d',
                transformStyle: 'preserve-3d',
                imageRendering: 'auto'
            };
            
            if (smoothness >= 30 || engine === 'light') renderingProps.backfaceVisibility = 'hidden';
            if (smoothness >= 60 || engine === 'medium') {
                renderingProps.willChange = 'transform, opacity';
                renderingProps.transformStyle = 'preserve-3d';
            }
            if (smoothness >= 90 || engine === 'heavy' || engine === 'ultra') {
                renderingProps.contain = 'layout style paint';
            }

            // GPU Forcing
            if (engine === 'heavy') renderingProps.perspective = '1000px';
            if (engine === 'ultra') renderingProps.perspective = '2000px';

            return { 
                transform: 'scale3d(1, 1, 1) translate3d(0, 0, 0) rotate(0.001deg)', 
                opacity: 1,
                filter: 'none',
                transition: `
                   transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${stagger}ms, 
                   opacity 0.6s ease-out ${stagger}ms
                `,
                willChange: 'transform, opacity',
                ...renderingProps
            };
        }

        if (isActive) {
            return {
                transform: `scale3d(1, 1, 1) translate3d(${parallaxX}px, ${parallaxY}px, 0) rotate(0.001deg)`,
                opacity: 0,
                transition: 'opacity 0.05s ease',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden'
            };
        }

        if (bounceTrigger > 0 && (devAnimationSettings?.dockBounceEnabled ?? true)) {
            const stagger = index * 50;
            return {
                animation: `icon-pop 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${stagger}ms`,
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden'
            };
        }

        if (isDragOver) {
            return {
                transform: 'scale3d(1.15, 1.15, 1) translate3d(0, 0, 0) rotate(0.001deg)',
                opacity: 1,
                filter: 'brightness(1.2)',
                transition: 'transform 0.2s ease',
                zIndex: 50,
                willChange: 'transform',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden'
            };
        }
        
        if (isDraggingSource) {
            return {
                opacity: 0.4,
                transform: 'scale3d(0.9, 0.9, 1) translate3d(0, 0, 0) rotate(0.001deg)',
                filter: 'grayscale(1)',
                transition: 'opacity 0.2s ease',
                willChange: 'transform, opacity',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden'
            };
        }

        const smoothness = devAnimationSettings?.smoothnessLevel || 50;
        const engine = devAnimationSettings?.processingEngine || 'medium';
        const renderingProps: React.CSSProperties = {
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden',
            WebkitTransformStyle: 'preserve-3d',
            transformStyle: 'preserve-3d',
            imageRendering: 'auto'
        };
        
        if (smoothness >= 30 || engine === 'light') {
            renderingProps.backfaceVisibility = 'hidden';
            renderingProps.WebkitFontSmoothing = 'antialiased';
        }
        if (smoothness >= 60 || engine === 'medium') {
            renderingProps.willChange = 'transform, opacity';
            renderingProps.transformStyle = 'preserve-3d';
        }
        if (smoothness >= 90 || engine === 'heavy' || engine === 'ultra') {
            renderingProps.contain = 'layout style paint';
        }

        // GPU Forcing
        if (engine === 'heavy') renderingProps.perspective = '1000px';
        if (engine === 'ultra') renderingProps.perspective = '2000px';

        return { 
            transform: `scale3d(1, 1, 1) translate3d(${parallaxX}px, ${parallaxY}px, 0) rotate(0.001deg)`, 
            opacity: 1, 
            filter: 'none',
            transition: isEditing ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            ...renderingProps
        };
    };

    return (
        <div
            data-slot="true"
            data-index={index}
            data-is-dock={isDock}
            className={`flex flex-col items-center gap-1 relative group 
                ${isEditing ? 'cursor-grab active:cursor-grabbing' : (!id ? 'pointer-events-none' : 'cursor-pointer')} 
                ${isEditing && id && !isDraggingSource ? 'animate-[wiggle_0.3s_linear_infinite]' : ''}
                ${!isEditing && !isUnlocking && !isHidden && !isActive && id ? 'icon-spring' : ''}
                ${isDragOver ? 'z-50' : ''}
            `}
            style={getStyles()}
            onClick={(e) => onItemClick(e, id)}
            onTouchStart={(e) => onIconTouchStart(e, index, isDock, id)}
            draggable={isEditing}
            onDragStart={(e) => onDragStart(e, index, isDock)}
            onDragEnter={(e) => onDragEnter(e, index, isDock)}
            onDragEnd={onDragEnd}
            onDragOver={(e) => onDragOver(e, index, isDock)}
        >
            {!id && (
                 <div 
                    className={`w-[60px] h-[60px] rounded-[18px] transition-colors ${isEditing ? 'bg-white/5 border-2 border-dashed border-white/20 pointer-events-auto' : ''}`}
                    onDragEnter={(e) => onDragEnter(e, index, isDock)}
                    onDragOver={(e) => onDragOver(e, index, isDock)}
                 ></div>
            )}

            {id && (
                <>
                    {isEditing && (
                        <>
                            {!isSettings && (
                                <button 
                                    className="absolute -top-2 -left-2 z-30 w-6 h-6 bg-gray-500/90 backdrop-blur-md rounded-full text-white flex items-center justify-center shadow-md active:scale-95 transition-transform pointer-events-auto"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onUninstallApp?.(id);
                                    }}
                                >
                                    <Minus size={14} strokeWidth={4} />
                                </button>
                            )}
                            
                            {!isFolder && (
                                <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1 text-white z-20 shadow-sm opacity-90 animate-bounce pointer-events-none">
                                    <PenTool size={8} strokeWidth={3} />
                                </div>
                            )}
                        </>
                    )}
                    
                    <div 
                        className={`icon-container w-[60px] h-[60px] transition-all overflow-hidden ${isEditing ? 'pointer-events-none' : ''}`}
                        style={{ 
                            borderRadius: effectiveBorderRadius,
                            transform: `scale3d(${currentStyle.scale * iconScale}, ${currentStyle.scale * iconScale}, 1)`,
                        }}
                    >
                        {isFolder ? (
                            <FolderIconRenderer folder={config} allAppsMap={allAppsMap} fakeApps={fakeApps} />
                        ) : (
                            <div 
                                className={`w-full h-full bg-white bg-cover bg-center ${isFake ? 'grayscale' : ''}`}
                                style={{ backgroundImage: `url(${config.icon})`, backgroundSize: bgSize }}
                            />
                        )}
                    </div>
                    
                    {!isDock && !hideLabels && (
                        <span 
                            className={`text-[10px] text-white font-normal text-center mt-1 font-['Cairo'] truncate w-full px-1 ${isEditing ? 'pointer-events-none' : ''}`}
                            style={{ 
                                textShadow: '0 1px 3px rgba(0,0,0,0.6)',
                            }}
                        >
                            {config.title}
                        </span>
                    )}
                </>
            )}
        </div>
    );
});

const HomeScreen: React.FC<HomeScreenProps> = ({ 
    homeGrid, dockGrid, folders, setHomeGrid, setDockGrid, setFolders, allAppsMap,
    onOpenApp, iconStyle, activeAppId, isClosing, iconScale, iconBorderRadius,
    isHidden, isUnlocking, animationSettings, devAnimationSettings,
    isEditing, setIsEditing, widgets, onToggleWidget,
    setWallpaper, setIconStyle, setIconScale, setIconBorderRadius, onReset, customIcons, setCustomIcons,
    hideLabels, setHideLabels, fakeApps, onAddFakeApp, onUninstallApp,
    currentPage, setCurrentPage, navMode, setNavMode,
    frameWidth, setFrameWidth, frameHeight, setFrameHeight,
    onDoubleTap
}) => {
    const pressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const lastTap = useRef<number>(0);
    const dragItem = useRef<{ index: number, isDock: boolean, type: 'app' | 'folder' } | null>(null);
    const dragOverItem = useRef<{ index: number, isDock: boolean } | null>(null);
    
    const wallpaperInputRef = useRef<HTMLInputElement>(null);
    const iconInputRef = useRef<HTMLInputElement>(null);
    const [selectedAppForIcon, setSelectedAppForIcon] = useState<string | null>(null);
    
    // Editor State
    const [rawImageForEditor, setRawImageForEditor] = useState<string | null>(null);
    // REMOVED: contextMenu state
    const [isMenuOpen, setIsMenuOpen] = useState(false); // Controls if the side menu is fully open
    
    // Fake App Picker
    const [showFakeAppPicker, setShowFakeAppPicker] = useState(false);

    // Folder State
    const [openFolderId, setOpenFolderId] = useState<string | null>(null);
    const folderOriginRect = useRef<DOMRect | null>(null);

    // --- NEW Customization States ---
    const [gridCols, setGridCols] = useState<4 | 5>(4); // 4 or 5 columns
    const [enableParallax, setEnableParallax] = useState(false);
    const [dockBlur, setDockBlur] = useState(25); // 0 to 50
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    
    // Bounce Animation State
    const [bounceTrigger, setBounceTrigger] = useState(0);
    
    // Pagination State
    // currentPage state lifted to App.tsx
    const [dragOffset, setDragOffset] = useState(0);
    const pageTouchStart = useRef<{x: number, y: number} | null>(null);
    const clickLockRef = useRef(false);

    const ITEMS_PER_PAGE = gridCols * 6; // 6 Rows
    const totalPages = Math.ceil(homeGrid.length / ITEMS_PER_PAGE);

    const handlePageTouchStart = (e: React.TouchEvent) => {
        if (isEditing) return;
        pageTouchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const handlePageTouchMove = (e: React.TouchEvent) => {
        if (isEditing || pageTouchStart.current === null) return;
        const currentX = e.touches[0].clientX;
        const currentY = e.touches[0].clientY;
        const diffX = currentX - pageTouchStart.current.x;
        const diffY = currentY - pageTouchStart.current.y;

        // Only move if horizontal drag is significant (threshold)
        if (Math.abs(diffX) > 10) {
            setDragOffset(diffX);
        }
        
        // Cancel long press if scrolling (any direction)
        if ((Math.abs(diffX) > 5 || Math.abs(diffY) > 5) && pressTimer.current) {
            clearTimeout(pressTimer.current);
        }
    };

    const handlePageTouchEnd = () => {
        if (isEditing || pageTouchStart.current === null) return;
        
        if (Math.abs(dragOffset) > 50) { // Threshold for swipe
            if (dragOffset > 0 && currentPage > 0) {
                setCurrentPage(prev => prev - 1);
            } else if (dragOffset < 0 && currentPage < totalPages - 1) {
                setCurrentPage(prev => prev + 1);
            }
        }
        
        setDragOffset(0);
        pageTouchStart.current = null;
    };

    // Edit Menu Tab State
    const [editTab, setEditTab] = useState<'layout' | 'icons' | 'wallpaper' | 'widgets'>('layout');

    const currentStyle = ICON_STYLES.find(s => s.name === iconStyle) || ICON_STYLES[0];
    const bgSize = currentStyle.zoom ? `${currentStyle.zoom}%` : 'cover';
    const effectiveBorderRadius = iconBorderRadius !== undefined ? `${iconBorderRadius}px` : currentStyle.borderRadius;

    // --- Parallax Logic ---
    useEffect(() => {
        if (!enableParallax || isHidden || activeAppId) return;

        const handleMouseMove = (e: MouseEvent) => {
            const parallaxFactor = devAnimationSettings?.wallpaperParallaxFactor || 20;
            if (parallaxFactor === 0) return;
            
            // Calculate percentage from center (-1 to 1)
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = (e.clientY / window.innerHeight) * 2 - 1;
            setMousePos({ x, y });
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [enableParallax, isHidden, activeAppId, devAnimationSettings?.wallpaperParallaxFactor]);

    // Reset menu state when editing closes
    useEffect(() => {
        if (!isEditing) setIsMenuOpen(false);
    }, [isEditing]);

    // --- Helpers ---
    const getAppOrFolder = (id: string | null) => {
        if (!id) return null;
        if (folders[id]) return { type: 'folder', data: folders[id] };
        return { type: 'app', data: allAppsMap[id] };
    };

    const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
        if (isEditing || openFolderId) return;
        
        // Double Tap Detection
        const now = Date.now();
        const DOUBLE_TAP_DELAY = 300;
        if (now - lastTap.current < DOUBLE_TAP_DELAY) {
            if (onDoubleTap) {
                onDoubleTap();
                if (pressTimer.current) clearTimeout(pressTimer.current);
                return;
            }
        }
        lastTap.current = now;

        // Track start position for movement detection (to cancel long press)
        if ('touches' in e) {
             pageTouchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        } else {
             pageTouchStart.current = { x: (e as React.MouseEvent).clientX, y: (e as React.MouseEvent).clientY };
        }

        // DIRECT EDIT MODE TRIGGER
        pressTimer.current = setTimeout(() => {
            setIsEditing(true);
            playSound('toggle');
        }, 800);
    };

    const handleTouchEnd = () => {
        if (pressTimer.current) clearTimeout(pressTimer.current);
    };

    const handleItemClick = (e: React.MouseEvent<HTMLDivElement>, id: string | null) => {
        if (!id) return;
        
        // Debounce to prevent rapid double-opening which causes lag
        if (clickLockRef.current) return;
        clickLockRef.current = true;
        setTimeout(() => { clickLockRef.current = false; }, 300);

        if (isEditing) {
            // Check if app to edit icon
            if (!folders[id]) {
                setSelectedAppForIcon(id);
                if(iconInputRef.current) iconInputRef.current.click();
            }
            return;
        }

        const item = getAppOrFolder(id);
        const iconElement = e.currentTarget.querySelector('.icon-container'); 
        const rect = iconElement ? iconElement.getBoundingClientRect() : e.currentTarget.getBoundingClientRect();

        if (item?.type === 'folder') {
            playSound('tap');
            folderOriginRect.current = rect;
            setOpenFolderId(id);
        } else if (item?.type === 'app') {
            playSound('tap');
            onOpenApp(item.data as AppConfig, rect);
        }
    };

    // --- Drag & Drop Logic ---
    const handleDragStart = (e: React.DragEvent, index: number, isDock: boolean) => {
        if (!isEditing) { e.preventDefault(); return; }
        const grid = isDock ? dockGrid : homeGrid;
        const itemId = grid[index];
        if (!itemId) { e.preventDefault(); return; }

        dragItem.current = { index, isDock, type: folders[itemId] ? 'folder' : 'app' };
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragEnter = (e: React.DragEvent, index: number, isDock: boolean) => {
        if (!isEditing) return;
        e.preventDefault();
        dragOverItem.current = { index, isDock };
    };

    const handleDragOver = (e: React.DragEvent, index: number, isDock: boolean) => {
        if (!isEditing) return;
        e.preventDefault();
        dragOverItem.current = { index, isDock };
    };

    const handleDragEnd = () => {
        const source = dragItem.current;
        const target = dragOverItem.current;

        if (source && target) {
            if (source.index === target.index && source.isDock === target.isDock) {
                dragItem.current = null;
                dragOverItem.current = null;
                return;
            }

            const sourceGrid = source.isDock ? [...dockGrid] : [...homeGrid];
            const targetGrid = target.isDock ? [...dockGrid] : [...homeGrid];
            const sourceId = sourceGrid[source.index];
            const targetId = targetGrid[target.index];

            if (!sourceId) return; 

            if (source.isDock === target.isDock) {
                // Same Grid Swap
                const temp = sourceGrid[source.index];
                sourceGrid[source.index] = targetGrid[target.index];
                sourceGrid[target.index] = temp;

                if (source.isDock) setDockGrid(sourceGrid); else setHomeGrid(sourceGrid);

            } else {
                // Different Grids
                sourceGrid[source.index] = targetId; 
                targetGrid[target.index] = sourceId;

                if (source.isDock) setDockGrid(sourceGrid); else setHomeGrid(sourceGrid);
                if (target.isDock) setDockGrid(targetGrid); else setHomeGrid(targetGrid);
            }
        }
        dragItem.current = null;
        dragOverItem.current = null;
    };

    // --- Touch Drag & Drop State ---
    const [touchDrag, setTouchDrag] = useState<{
        index: number;
        isDock: boolean;
        id: string;
        x: number;
        y: number;
        offsetX: number;
        offsetY: number;
    } | null>(null);
    
    const [dragOverIndex, setDragOverIndex] = useState<{ index: number, isDock: boolean } | null>(null);

    const handleIconTouchStart = (e: React.TouchEvent, index: number, isDock: boolean, id: string | null) => {
        if (!isEditing || !id) return;
        
        const touch = e.touches[0];
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        
        setTouchDrag({
            index,
            isDock,
            id,
            x: touch.clientX,
            y: touch.clientY,
            offsetX: touch.clientX - rect.left,
            offsetY: touch.clientY - rect.top + 80 // Offset Y to show above finger
        });
    };

    const handleContainerTouchMove = (e: React.TouchEvent) => {
        if (touchDrag) {
            const touch = e.touches[0];
            setTouchDrag(prev => prev ? ({ ...prev, x: touch.clientX, y: touch.clientY }) : null);
            
            // Detect hover target
            const elements = document.elementsFromPoint(touch.clientX, touch.clientY);
            const slot = elements.find(el => el.hasAttribute('data-slot'));
            if (slot) {
                const targetIndex = parseInt(slot.getAttribute('data-index') || '-1');
                const targetIsDock = slot.getAttribute('data-is-dock') === 'true';
                if (targetIndex !== -1) {
                    setDragOverIndex({ index: targetIndex, isDock: targetIsDock });
                } else {
                    setDragOverIndex(null);
                }
            } else {
                setDragOverIndex(null);
            }
        } else {
            handlePageTouchMove(e);
        }
    };

    const handleContainerTouchEnd = (e: React.TouchEvent) => {
        if (touchDrag) {
            if (dragOverIndex) {
                const { index: targetIndex, isDock: targetIsDock } = dragOverIndex;
                
                if (targetIndex !== -1) {
                    const sourceGrid = touchDrag.isDock ? [...dockGrid] : [...homeGrid];
                    const targetGrid = targetIsDock ? [...dockGrid] : [...homeGrid];
                    
                    const sourceId = sourceGrid[touchDrag.index];
                    const targetId = targetGrid[targetIndex];
                    
                    if (sourceId) {
                        if (touchDrag.isDock === targetIsDock) {
                            // Same Grid Swap
                            sourceGrid[touchDrag.index] = targetId;
                            sourceGrid[targetIndex] = sourceId;
                            if (touchDrag.isDock) setDockGrid(sourceGrid); else setHomeGrid(sourceGrid);
                        } else {
                            // Different Grids
                            sourceGrid[touchDrag.index] = targetId;
                            targetGrid[targetIndex] = sourceId;
                            
                            if (touchDrag.isDock) setDockGrid(sourceGrid); else setHomeGrid(sourceGrid);
                            if (targetIsDock) setDockGrid(targetGrid); else setHomeGrid(targetGrid);
                        }
                        playSound('tap');
                    }
                }
            }
            setTouchDrag(null);
            setDragOverIndex(null);
        } else {
            handlePageTouchEnd();
            handleTouchEnd();
        }
    };

    // --- Render Items ---

    const renderItem = (id: string | null, index: number, isDock: boolean) => {
        const item = getAppOrFolder(id);
        const isActive = id && activeAppId === id;
        const isFake = id && fakeApps && fakeApps[id];
        const isSettings = id === 'settings';

        const isDragOver = dragOverIndex && dragOverIndex.index === index && dragOverIndex.isDock === isDock;
        const isDraggingSource = touchDrag && touchDrag.index === index && touchDrag.isDock === isDock;

        const parallaxFactor = devAnimationSettings?.wallpaperParallaxFactor || 20;
        const parallaxX = enableParallax && !isEditing && !activeAppId ? mousePos.x * (isDock ? 2 : (parallaxFactor / 4)) : 0;
        const parallaxY = enableParallax && !isEditing && !activeAppId ? mousePos.y * (isDock ? 2 : (parallaxFactor / 4)) : 0;

        return (
            <IconItem
                key={`${isDock ? 'dock' : 'home'}-${index}`}
                id={id}
                index={index}
                isDock={isDock}
                isEditing={isEditing}
                isHidden={isHidden}
                isUnlocking={isUnlocking}
                isActive={isActive || false}
                isClosing={isClosing}
                isDraggingSource={isDraggingSource || false}
                isDragOver={isDragOver || false}
                iconScale={iconScale}
                effectiveBorderRadius={effectiveBorderRadius}
                currentStyle={currentStyle}
                bgSize={bgSize}
                hideLabels={hideLabels || false}
                parallaxX={parallaxX}
                parallaxY={parallaxY}
                animationSettings={animationSettings}
                devAnimationSettings={devAnimationSettings}
                gridCols={gridCols}
                bounceTrigger={bounceTrigger}
                item={item}
                isFake={isFake || false}
                isSettings={isSettings}
                fakeApps={fakeApps}
                allAppsMap={allAppsMap}
                onItemClick={handleItemClick}
                onIconTouchStart={handleIconTouchStart}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                onUninstallApp={onUninstallApp}
            />
        );
    };

    // --- Upload Handlers ---
    const handleWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setWallpaper(reader.result as string);
            reader.readAsDataURL(file);
        }
    };
    const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && selectedAppForIcon) {
            const reader = new FileReader();
            reader.onloadend = () => setRawImageForEditor(reader.result as string);
            reader.readAsDataURL(file);
        }
        e.target.value = '';
    };

    // Animation Variables for Container Scale/Fade
    const shouldRecede = activeAppId && !isClosing;

    // Apply scaling when editing is active
    const containerStyle = {
        transform: isEditing ? 'scale(0.8) rotate(0.001deg)' : (shouldRecede ? 'scale(0.85) rotate(0.001deg)' : 'scale(1) rotate(0.001deg)'),
        opacity: shouldRecede ? 0.5 : 1,
        transition: `transform ${animationSettings.duration}s ${animationSettings.bezier}, opacity ${animationSettings.duration}s ease`,
        transformOrigin: 'center center',
        '--icon-press-scale': devAnimationSettings?.iconPressScale || 0.9,
        WebkitBackfaceVisibility: 'hidden',
        backfaceVisibility: 'hidden',
        WebkitTransformStyle: 'preserve-3d',
        transformStyle: 'preserve-3d',
        WebkitFontSmoothing: 'antialiased'
    } as React.CSSProperties;

    const getFolderAnimClass = () => {
        const type = devAnimationSettings?.folderAnimationType || 'zoom';
        if (type === 'slide') return 'animate-in slide-in-from-bottom-10';
        if (type === 'fade') return 'animate-in fade-in';
        return 'animate-in zoom-in-90';
    };

    return (
        <div 
            className="flex flex-col h-full pt-20 pb-4 relative z-10 select-none"
            onMouseDown={handleTouchStart}
            onMouseUp={handleTouchEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleContainerTouchMove}
            onTouchEnd={handleContainerTouchEnd}
            style={{ '--icon-press-scale': devAnimationSettings?.iconPressScale || 0.9 } as React.CSSProperties}
        >
            {/* Done Button (Visible when Editing) */}
            {isEditing && (
                <div className="absolute top-4 right-6 z-[100] animate-in slide-in-from-top-10 duration-300">
                    <button 
                        onClick={() => setIsEditing(false)}
                        className="bg-white/20 backdrop-blur-xl border border-white/20 text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-lg hover:bg-white/30 active:scale-95 transition-all"
                    >
                        تم
                    </button>
                </div>
            )}

            {/* Side Edit Button (Visible when Editing) */}
            {isEditing && (
                <div className="absolute top-1/2 right-0 z-[100] animate-in slide-in-from-right-10 duration-500" style={{ transform: 'translate3d(0, -50%, 0)' }}>
                    <button 
                        onClick={() => setIsMenuOpen(true)}
                        className={`bg-[#1c1c1e]/80 backdrop-blur-xl border-l border-y border-white/10 rounded-l-2xl p-3 text-white shadow-2xl hover:bg-[#1c1c1e] active:scale-95 transition-all flex flex-col items-center gap-2
                        ${isMenuOpen ? 'translate-x-full opacity-0 pointer-events-none' : 'translate-x-0 opacity-100'}`}
                    >
                        <Settings2 size={24} className="animate-[spin_10s_linear_infinite]" />
                        <span className="text-[10px] font-bold vertical-text" style={{ writingMode: 'vertical-rl' }}>تخصيص</span>
                    </button>
                </div>
            )}

            {/* Folder Open Overlay */}
            {openFolderId && folders[openFolderId] && (
                <div 
                    className="absolute inset-0 z-[100] flex flex-col items-center justify-center animate-in fade-in duration-300"
                    onClick={(e) => { 
                         if(e.target === e.currentTarget) setOpenFolderId(null); 
                    }}
                >
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-xl transition-all duration-300"></div>
                    <div className={`relative z-10 w-[300px] bg-white/20 backdrop-blur-2xl rounded-[35px] p-6 border border-white/20 shadow-2xl duration-300 ${getFolderAnimClass()}`}>
                        <h2 className="text-white text-center text-xl font-bold mb-6">{folders[openFolderId].title}</h2>
                        <div className="grid grid-cols-3 gap-6 place-items-center">
                            {folders[openFolderId].apps.map(appId => {
                                const app = allAppsMap[appId];
                                return (
                                    <div 
                                        key={appId} 
                                        className="flex flex-col items-center gap-2 cursor-pointer active:scale-90 transition-transform"
                                        onClick={(e) => {
                                            if (isEditing) {
                                                e.stopPropagation();
                                                setSelectedAppForIcon(appId);
                                                if(iconInputRef.current) iconInputRef.current.click();
                                                return;
                                            }
                                            const iconElement = e.currentTarget.querySelector('.icon-container') || e.currentTarget.querySelector('div.w-\\[60px\\]') || e.currentTarget;
                                            const rect = iconElement.getBoundingClientRect();
                                            onOpenApp(app, rect);
                                        }}
                                    >
                                        <div 
                                            className={`w-[60px] h-[60px] bg-white bg-cover bg-center rounded-[14px] relative ${isEditing ? 'animate-[wiggle_0.3s_linear_infinite]' : ''}`}
                                            style={{ backgroundImage: `url(${app.icon})` }}
                                        >
                                            {isEditing && (
                                                <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1 text-white z-20 shadow-sm opacity-90 animate-bounce pointer-events-none">
                                                    <PenTool size={8} strokeWidth={3} />
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-white text-xs">{app.title}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Fake App Picker Overlay */}
            {showFakeAppPicker && (
                <div className="absolute inset-0 z-[200] flex flex-col items-center justify-center animate-in fade-in duration-200">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={() => setShowFakeAppPicker(false)}></div>
                    <div className="relative z-10 w-full max-w-sm h-[60%] bg-[#1c1c1e] rounded-3xl overflow-hidden flex flex-col border border-white/10 shadow-2xl">
                        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                            <span className="text-white font-bold">Select App to Fake</span>
                            <button onClick={() => setShowFakeAppPicker(false)} className="bg-gray-700 rounded-full p-1 text-white"><X size={16}/></button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-4 gap-4 no-scrollbar">
                            {(Object.values(allAppsMap) as AppConfig[]).filter(app => !fakeApps?.[app.id]).map(app => (
                                <div key={app.id} className="flex flex-col items-center gap-2 cursor-pointer active:opacity-50" 
                                    onClick={() => {
                                        onAddFakeApp?.(app.id);
                                        setShowFakeAppPicker(false);
                                    }}
                                >
                                    <img src={app.icon} className="w-12 h-12 rounded-xl grayscale" />
                                    <span className="text-[10px] text-gray-400 truncate w-full text-center">{app.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Editor Modal */}
            {rawImageForEditor && (
                <IconEditor 
                    imageSrc={rawImageForEditor}
                    onSave={(url) => { if(selectedAppForIcon) setCustomIcons({...customIcons, [selectedAppForIcon]: url}); setRawImageForEditor(null); setSelectedAppForIcon(null); }}
                    onCancel={() => { setRawImageForEditor(null); setSelectedAppForIcon(null); }}
                    borderRadius={effectiveBorderRadius}
                />
            )}

            <input type="file" ref={wallpaperInputRef} accept="image/*" className="hidden" onChange={handleWallpaperUpload} />
            <input type="file" ref={iconInputRef} accept="image/*" className="hidden" onChange={handleIconUpload} />

            {/* Widgets - Part of the scale animation */}
            {(widgets.length > 0 || isEditing) && (
                <div 
                    className={`px-6 flex flex-col gap-4 mb-4 transition-all duration-700 ease-out ${isEditing ? 'gap-6 pointer-events-none' : ''}`} 
                    style={isHidden ? { opacity: 0, transform: 'scale3d(0.9, 0.9, 1) translate3d(0, 20px, 0)' } : containerStyle}
                >
                    {widgets.includes('clock') && (
                        <div className={`h-32 rounded-3xl bg-white/20 backdrop-blur-md flex flex-col justify-center px-6 relative ${isEditing ? 'animate-pulse ring-2 ring-blue-400 pointer-events-auto' : ''}`}>
                             {isEditing && <button onClick={() => onToggleWidget('clock')} className="absolute -top-2 -left-2 bg-red-500 rounded-full p-1 text-white shadow-md z-20 hover:scale-110 transition-transform"><X size={14}/></button>}
                             <h2 className="text-4xl text-white font-light">{new Date().getHours()}:{new Date().getMinutes().toString().padStart(2, '0')}</h2>
                             <p className="text-white/80 text-sm mt-1">القاهرة، مصر</p>
                        </div>
                    )}
                    {widgets.includes('weather') && (
                        <div className={`h-32 rounded-3xl bg-gradient-to-br from-blue-400/40 to-blue-600/40 backdrop-blur-md flex items-center justify-between px-6 relative ${isEditing ? 'animate-pulse ring-2 ring-blue-400 pointer-events-auto' : ''}`}>
                            {isEditing && <button onClick={() => onToggleWidget('weather')} className="absolute -top-2 -left-2 bg-red-500 rounded-full p-1 text-white shadow-md z-20 hover:scale-110 transition-transform"><X size={14}/></button>}
                            <div className="text-white">
                                <h3 className="text-3xl font-bold">24°</h3>
                                <p className="text-sm">مشمس غالباً</p>
                            </div>
                            <CloudSun size={48} className="text-yellow-300" />
                        </div>
                    )}
                    {isEditing && (
                        <div className="flex gap-4 justify-center animate-in fade-in zoom-in duration-300 pointer-events-auto">
                            {!widgets.includes('clock') && (
                                 <button onClick={() => onToggleWidget('clock')} className="flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white text-xs border border-white/20 shadow-lg active:scale-95"><Plus size={14} /> إضافة ساعة</button>
                            )}
                            {!widgets.includes('weather') && (
                                 <button onClick={() => onToggleWidget('weather')} className="flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white text-xs border border-white/20 shadow-lg active:scale-95"><Plus size={14} /> إضافة طقس</button>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Ghost Icon for Dragging */}
            {touchDrag && createPortal(
                <div 
                    className="fixed z-[9999] pointer-events-none opacity-80"
                    style={{ 
                        left: touchDrag.x - touchDrag.offsetX, 
                        top: touchDrag.y - touchDrag.offsetY,
                        width: '60px',
                        height: '60px'
                    }}
                >
                    {(() => {
                        const item = getAppOrFolder(touchDrag.id);
                        const config = item?.data as any;
                        const isFolder = item?.type === 'folder';
                        
                        return (
                            <div 
                                className="w-full h-full bg-white bg-cover bg-center rounded-[14px] shadow-2xl scale-110"
                                style={{ 
                                    backgroundImage: !isFolder ? `url(${config.icon})` : 'none',
                                    borderRadius: effectiveBorderRadius
                                }}
                            >
                                {isFolder && <FolderIconRenderer folder={config} allAppsMap={allAppsMap} fakeApps={fakeApps} />}
                            </div>
                        );
                    })()}
                </div>,
                document.body
            )}

            {/* MAIN GRID - Paginated */}
            <div 
                className="flex-1 relative overflow-hidden w-full pb-32"
                onTouchStart={handlePageTouchStart}
                onTouchMove={handleContainerTouchMove}
                onTouchEnd={handleContainerTouchEnd}
            >
                <div 
                    className="flex h-full transition-transform duration-300 ease-out"
                    style={{ 
                        transform: `translateX(calc(${-currentPage * (100 / totalPages)}% + ${dragOffset}px))`,
                        width: `${totalPages * 100}%`
                    }}
                >
                    {Array.from({ length: totalPages }).map((_, pageIndex) => (
                        <div 
                            key={pageIndex}
                            className={`grid ${gridCols === 5 ? 'grid-cols-5' : 'grid-cols-4'} gap-y-4 px-5 content-start w-full`}
                            style={{ 
                                ...containerStyle,
                                width: `${100 / totalPages}%`
                            }}
                        >
                            {homeGrid.slice(pageIndex * ITEMS_PER_PAGE, (pageIndex + 1) * ITEMS_PER_PAGE).map((id, localIndex) => {
                                const absoluteIndex = pageIndex * ITEMS_PER_PAGE + localIndex;
                                return renderItem(id, absoluteIndex, false);
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Page Indicators */}
            <div className={`absolute bottom-[115px] left-0 right-0 flex justify-center gap-2 transition-opacity duration-300 ${isEditing || activeAppId ? 'opacity-0' : 'opacity-100'}`}>
                {Array.from({ length: totalPages }).map((_, i) => (
                    <div 
                        key={i} 
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentPage ? 'bg-white' : 'bg-white/40'}`}
                    ></div>
                ))}
            </div>

            {/* DOCK GRID - Part of the scale animation */}
            <div className={`absolute bottom-5 left-4 right-4 h-[90px] bg-white/20 rounded-[35px] grid grid-cols-4 items-center justify-items-center px-4 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/20 transition-transform duration-300 ${isEditing ? 'translate-y-[-20px]' : ''}`}
                 style={{ 
                     transition: isUnlocking 
                        ? 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s, opacity 0.4s ease-out 0.3s' 
                        : `transform ${animationSettings.duration}s ${animationSettings.bezier}, opacity ${animationSettings.duration}s ease`, 
                     
                     transform: isHidden 
                        ? 'translate3d(0, 100px, 0)' 
                        : (isEditing 
                            ? 'translate3d(0, -20px, 0) scale3d(0.8, 0.8, 1)' // Shrink dock in edit mode too
                            : (shouldRecede ? 'scale3d(0.85, 0.85, 1)' : 'translate3d(0, 0, 0)') 
                        ),
                     opacity: isHidden ? 0 : (shouldRecede ? 0.5 : 1),
                     backdropFilter: `blur(${dockBlur}px)`
                 }}
            >
                 {dockGrid.map((id, index) => renderItem(id, index, true))}
            </div>
            
            {/* Edit Controls Bottom Sheet (Triggered by Side Button) */}
            <div 
                className={`absolute bottom-0 left-0 right-0 bg-[#1c1c1e]/95 backdrop-blur-3xl border-t border-white/10 rounded-t-[35px] z-50 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)] transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1)
                ${isMenuOpen ? 'translate-y-0 h-[550px]' : 'translate-y-[110%]'}`}
            >
                {/* Drag Handle */}
                <div className="w-full flex justify-center pt-3 pb-1 cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                    <div className="w-12 h-1.5 bg-white/20 rounded-full"></div>
                </div>

                {/* Header */}
                <div className="flex justify-between items-center px-6 pb-4">
                    <span className="text-white text-xl font-bold flex items-center gap-2">
                        <Settings2 size={24} className="text-blue-500" /> تخصيص الواجهة
                    </span>
                    <div className="flex gap-2">
                        <button onClick={onReset} className="bg-white/10 text-white p-2 rounded-full hover:bg-white/20 active:scale-95 transition-all" title="استعادة الافتراضي">
                            <RefreshCw size={16}/>
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="px-6 mb-4">
                    <div className="flex p-1 bg-white/10 rounded-2xl">
                        <button 
                            onClick={() => setEditTab('layout')} 
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${editTab === 'layout' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                        >
                            <LayoutGrid size={16} /> تخطيط
                        </button>
                        <button 
                            onClick={() => setEditTab('icons')} 
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${editTab === 'icons' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                        >
                            <Aperture size={16} /> أيقونات
                        </button>
                        <button 
                            onClick={() => setEditTab('wallpaper')} 
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${editTab === 'wallpaper' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                        >
                            <ImageIcon size={16} /> خلفيات
                        </button>
                        <button 
                            onClick={() => setEditTab('widgets')} 
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${editTab === 'widgets' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                        >
                            <Plus size={16} /> ويدجت
                        </button>
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-8 flex flex-col gap-6">
                    
                    {/* LAYOUT TAB */}
                    {editTab === 'layout' && (
                        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Grid3X3 size={14} /> الشبكة (Grid)</span>
                                <div className="flex bg-black/20 rounded-xl p-1.5">
                                    <button onClick={() => setGridCols(4)} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${gridCols === 4 ? 'bg-white/20 text-white shadow-sm' : 'text-gray-400'}`}>4x6</button>
                                    <button onClick={() => setGridCols(5)} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${gridCols === 5 ? 'bg-white/20 text-white shadow-sm' : 'text-gray-400'}`}>5x6</button>
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Layers size={14} /> تأثيرات بصرية</span>
                                
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm text-white">تأثير العمق (Parallax)</span>
                                    <button 
                                        onClick={() => setEnableParallax(!enableParallax)} 
                                        className={`w-12 h-7 rounded-full transition-colors relative ${enableParallax ? 'bg-blue-500' : 'bg-white/20'}`}
                                    >
                                        <div className={`absolute top-1 bottom-1 w-5 h-5 bg-white rounded-full transition-transform ${enableParallax ? 'left-6' : 'left-1'}`}></div>
                                    </button>
                                </div>

                                <div className="flex flex-col gap-2 mb-4">
                                    <div className="flex justify-between text-xs text-gray-300">
                                        <span>ضبابية الشريط السفلي (Dock Blur)</span>
                                        <span>{dockBlur}px</span>
                                    </div>
                                    <input 
                                        type="range" min="0" max="50" step="5" value={dockBlur} onChange={(e) => setDockBlur(parseInt(e.target.value))} 
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                    />
                                </div>

                                <button 
                                    onClick={() => setBounceTrigger(prev => prev + 1)}
                                    className="w-full mt-2 flex items-center justify-center gap-2 bg-white/10 text-white border border-white/10 rounded-xl py-3 hover:bg-white/20 active:scale-95 transition-all text-sm font-bold"
                                >
                                    <Activity size={16} />
                                    <span>تجربة ارتداد الأيقونات</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ICONS TAB */}
                    {editTab === 'icons' && (
                        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                             <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Palette size={14} /> نمط الأيقونات</span>
                                <div className="grid grid-cols-3 gap-3">
                                    {ICON_STYLES.map(style => (
                                        <button 
                                            key={style.name}
                                            onClick={() => setIconStyle(style.name)}
                                            className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${iconStyle === style.name ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                                        >
                                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden" style={{ borderRadius: style.borderRadius }}>
                                                <img src={ICONS.PHOTOS} className="w-full h-full object-cover" />
                                            </div>
                                            <span className={`text-xs font-medium ${iconStyle === style.name ? 'text-blue-400' : 'text-gray-400'}`}>{style.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Maximize size={14} /> الحجم والشكل</span>
                                
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between text-xs text-gray-300">
                                            <span>حجم الأيقونة</span>
                                            <span>{Math.round(iconScale * 100)}%</span>
                                        </div>
                                        <input 
                                            type="range" min="0.5" max="1.2" step="0.05" value={iconScale} onChange={(e) => setIconScale(parseFloat(e.target.value))} 
                                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between text-xs text-gray-300">
                                            <span>استدارة الحواف</span>
                                            <span>{iconBorderRadius !== undefined ? iconBorderRadius : parseInt(currentStyle.borderRadius)}px</span>
                                        </div>
                                        <input 
                                            type="range" min="0" max="30" step="1" 
                                            value={iconBorderRadius !== undefined ? iconBorderRadius : parseInt(currentStyle.borderRadius)} 
                                            onChange={(e) => setIconBorderRadius(parseInt(e.target.value))} 
                                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center justify-between">
                                <span className="text-sm text-white flex items-center gap-2"><Type size={16} /> إخفاء أسماء التطبيقات</span>
                                <button 
                                    onClick={() => setHideLabels(!hideLabels)} 
                                    className={`w-12 h-7 rounded-full transition-colors relative ${hideLabels ? 'bg-green-500' : 'bg-white/20'}`}
                                >
                                    <div className={`absolute top-1 bottom-1 w-5 h-5 bg-white rounded-full transition-transform ${hideLabels ? 'left-6' : 'left-1'}`}></div>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* WALLPAPER TAB */}
                    {editTab === 'wallpaper' && (
                        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><ImageIcon size={14} /> اختر خلفية</span>
                                <div className="grid grid-cols-3 gap-3">
                                    <button 
                                        onClick={() => wallpaperInputRef.current?.click()}
                                        className="aspect-[9/16] rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 text-gray-400 hover:bg-white/5 transition-colors"
                                    >
                                        <Upload size={24} />
                                        <span className="text-xs">رفع صورة</span>
                                    </button>
                                    {WALLPAPERS.map(wp => (
                                        <button 
                                            key={wp.id}
                                            onClick={() => setWallpaper(wp.url)}
                                            className="aspect-[9/16] rounded-xl overflow-hidden border border-white/10 relative group"
                                        >
                                            <img src={wp.thumb} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                            <span className="absolute bottom-2 left-2 text-[10px] text-white font-bold drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">{wp.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-3 flex items-center gap-2"><Palette size={12} /> ثيمات جاهزة (Themes)</span>
                                <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                                    {HOME_THEMES.map(theme => {
                                        const wpUrl = WALLPAPERS.find(w => w.id === theme.wallpaperId)?.thumb;
                                        return (
                                            <button 
                                                key={theme.id}
                                                onClick={() => {
                                                    const fullWp = WALLPAPERS.find(w => w.id === theme.wallpaperId)?.url;
                                                    if(fullWp) setWallpaper(fullWp);
                                                    setIconStyle(theme.iconStyle);
                                                }}
                                                className="flex flex-col items-center gap-2 min-w-[80px] group"
                                            >
                                                <div className={`w-16 h-24 rounded-xl border-2 overflow-hidden relative shadow-lg transition-transform group-active:scale-95 ${theme.previewColor} border-white/20`}>
                                                    {wpUrl && <img src={wpUrl} className="w-full h-full object-cover opacity-80" />}
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <span className="text-white font-bold text-xs drop-shadow-md">{theme.iconStyle}</span>
                                                    </div>
                                                </div>
                                                <span className="text-[10px] text-gray-400">{theme.name}</span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* WIDGETS TAB */}
                    {editTab === 'widgets' && (
                        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                             <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Plus size={14} /> إضافة ويدجت</span>
                                <div className="flex flex-col gap-3">
                                    <button 
                                        onClick={() => !widgets.includes('clock') && onToggleWidget('clock')}
                                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${widgets.includes('clock') ? 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed' : 'bg-white/10 border-white/10 hover:bg-white/20'}`}
                                    >
                                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                                            <Clock size={24} />
                                        </div>
                                        <div className="flex-1 text-right">
                                            <h3 className="text-white font-bold">الساعة الرقمية</h3>
                                            <p className="text-xs text-gray-400">عرض الوقت والتاريخ الحالي</p>
                                        </div>
                                        {widgets.includes('clock') && <Check size={20} className="text-green-500" />}
                                    </button>

                                    <button 
                                        onClick={() => !widgets.includes('weather') && onToggleWidget('weather')}
                                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${widgets.includes('weather') ? 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed' : 'bg-white/10 border-white/10 hover:bg-white/20'}`}
                                    >
                                        <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white">
                                            <CloudSun size={24} />
                                        </div>
                                        <div className="flex-1 text-right">
                                            <h3 className="text-white font-bold">الطقس</h3>
                                            <p className="text-xs text-gray-400">حالة الطقس ودرجة الحرارة</p>
                                        </div>
                                        {widgets.includes('weather') && <Check size={20} className="text-green-500" />}
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                                <span className="text-xs text-gray-400 font-bold uppercase mb-4 flex items-center gap-2"><Ghost size={14} /> تطبيقات وهمية</span>
                                <button 
                                    onClick={() => setShowFakeAppPicker(true)}
                                    className="w-full flex items-center justify-center gap-2 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-xl py-3 hover:bg-purple-500/30 active:scale-95 transition-all text-sm font-bold"
                                >
                                    <Plus size={16} />
                                    <span>إضافة تطبيق وهمي للشاشة</span>
                                </button>
                                <p className="text-[10px] text-gray-500 mt-2 text-center">التطبيقات الوهمية تظهر باللون الرمادي ولا يمكن فتحها.</p>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <style>{`
                @keyframes wiggle {
                    0% { transform: rotate(0deg); }
                    25% { transform: rotate(-2deg); }
                    50% { transform: rotate(0deg); }
                    75% { transform: rotate(2deg); }
                    100% { transform: rotate(0deg); }
                }
                @keyframes icon-pop {
                    0% { transform: scale3d(1, 1, 1); }
                    40% { transform: scale3d(1.2, 1.2, 1); }
                    70% { transform: scale3d(0.9, 0.9, 1); }
                    100% { transform: scale3d(1, 1, 1); }
                }
                .icon-spring {
                    /* Removed hardcoded transition to allow getStyles to control it precisely */
                }
                .icon-spring:active {
                    transform: scale3d(var(--icon-press-scale, 0.9), var(--icon-press-scale, 0.9), 1);
                    transition: transform 0.1s ease-out;
                }
                .vertical-text {
                    text-orientation: mixed;
                }
            `}</style>
        </div>
    );
};

export default HomeScreen;
