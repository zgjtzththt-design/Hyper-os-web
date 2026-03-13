
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { AppConfig, AppState, AnimationSettings, LockScreenConfig, HomeScreenAnimationSettings, AODSettings, ControlCenterSettings, CustomIconMap, SecuritySettings, WidgetType, LanguageCode, BatterySettings, Song, DeviceColor, Folder, WallpaperSettings, NotchSettings } from './types';
import { ICON_SETS, WALLPAPERS, ANIMATION_PRESETS, TRANSLATIONS, STORE_APPS, MUSIC_TRACKS, DEVICE_COLORS } from './constants';
import HomeScreen from './components/HomeScreen';
import LockScreen from './components/LockScreen';
import AppWindow from './components/AppWindow';
import StatusBar from './components/StatusBar';
import ControlCenter from './components/ControlCenter';
import AlwaysOnDisplay from './components/AlwaysOnDisplay';
import DynamicIsland from './components/DynamicIsland'; 
import TwrpScreen from './components/TwrpScreen';
import { playSound } from './utils/SoundManager';
import { CheckCircle2, Triangle, Circle, Square, Maximize, Menu, ChevronLeft } from 'lucide-react';

// Apps
import CameraApp from './components/apps/CameraApp';
import PhoneApp from './components/apps/PhoneApp';
import BrowserApp from './components/apps/BrowserApp'; 
import SettingsApp from './components/apps/SettingsApp';
import StoreApp from './components/apps/StoreApp';
import MusicApp from './components/apps/MusicApp';
import SpotifyApp from './components/apps/SpotifyApp'; 
import YoutubeApp from './components/apps/YoutubeApp'; 
import MagiskApp from './components/apps/MagiskApp';
import NotesApp from './components/apps/NotesApp';

// Simple placeholder for Photos/Messages
const PlaceholderApp = ({ title }: { title: string }) => (
    <div className="h-full flex items-center justify-center bg-white">
        <h1 className="text-2xl text-gray-400 font-bold">{title}</h1>
    </div>
);

// Helper for web apps
const WebAppWrapper = ({ url }: { url: string }) => (
    <div className="h-full bg-white flex flex-col pt-8">
         <iframe
            src={url}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-presentation"
            title="WebApp"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
    </div>
);

const App: React.FC = () => {
    // Default Settings
    const DEFAULTS = {
        lockWallpaper: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772889592/cd41wh6bkxjlmykixjmh.webp', 
        homeWallpaper: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772889592/cd41wh6bkxjlmykixjmh.webp', 
        iconScale: 1.0,
        borderRadius: 16,
    };

    const [lockWallpaper, setLockWallpaper] = useState(DEFAULTS.lockWallpaper);
    const [homeWallpaper, setHomeWallpaper] = useState(DEFAULTS.homeWallpaper);
    
    // Advanced Wallpaper Settings (The 30 Features)
    const [wallpaperSettings, setWallpaperSettings] = useState<WallpaperSettings>({
        blur: 0,
        brightness: 1,
        contrast: 1,
        saturation: 1,
        grayscale: 0,
        sepia: 0,
        hueRotate: 0,
        invert: 0,
        opacity: 1,
        scale: 1,
        parallaxStrength: 0, // Disabled by default for performance
        vignette: 0,
        overlayColor: '#000000',
        overlayOpacity: 0,
        noise: 0
    });

    const [locked, setLocked] = useState(true);
    const [isAOD, setIsAOD] = useState(false);
    const [isRecovery, setIsRecovery] = useState(false);
    const [loginNotification, setLoginNotification] = useState(false); // Keeps state but UI removed
    
    // Phone Scaling State
    const [containerScale, setContainerScale] = useState(1);
    const [showResizeModal, setShowResizeModal] = useState(false);

    // Full Screen Mode
    const [fullScreen, setFullScreen] = useState(false);

    // Boot Animation State
    const [isBooting, setIsBooting] = useState(true);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const timer = setTimeout(() => {
            setIsBooting(false);
            document.body.style.overflow = '';
        }, 8000);
        return () => {
            clearTimeout(timer);
            document.body.style.overflow = '';
        };
    }, []);

    // Language & Navigation
    const [language, setLanguage] = useState<LanguageCode>('ar');
    const [navMode, setNavMode] = useState<'gestures' | 'buttons'>('gestures');

    // Security Settings
    const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
        enabled: false,
        passcode: '0000',
        biometricsEnabled: true
    });
    const [showPasscodePad, setShowPasscodePad] = useState(false);
    const [fingerprintScanning, setFingerprintScanning] = useState(false);
    
    // Prevent double-tap opening multiple apps
    const isOpeningRef = useRef(false);

    // Home Screen State
    const [isEditing, setIsEditing] = useState(false);
    const [activeWidgets, setActiveWidgets] = useState<WidgetType[]>([]);
    const [hideLabels, setHideLabels] = useState(false); 
    const [currentPage, setCurrentPage] = useState(0); // Lifted state for pagination
    
    // App Management
    const [installedApps, setInstalledApps] = useState<string[]>(['camera', 'photos', 'settings', 'phone', 'safari', 'messages', 'store', 'music', 'magisk']);
    
    // Fake Apps State: Record<FakeAppId, OriginalAppId>
    const [fakeApps, setFakeApps] = useState<Record<string, string>>({});

    // Grid Management for "Place Anywhere"
    const [homeGrid, setHomeGrid] = useState<(string | null)[]>([]);
    const [dockGrid, setDockGrid] = useState<(string | null)[]>([]);
    
    // Folders State
    const [folders, setFolders] = useState<Record<string, Folder>>({});

    // Initialize Grid on Load with MORE slots for free placement (60 instead of 24)
    useEffect(() => {
        if (homeGrid.length === 0) {
            const initialDock = ['phone', 'safari', 'messages', 'music'];
            // Increased grid size to allow empty spaces (free placement)
            const grid: (string | null)[] = new Array(60).fill(null);
            
            // Standard Sequential Layout (No Gaps by Default)
            // Users can drag them anywhere later because the grid has null slots
            const defaultApps = ['store', 'settings', 'photos', 'camera', 'magisk', 'calendar', 'clock', 'weather'];
            
            defaultApps.forEach((appId, index) => {
                if (index < grid.length) {
                    grid[index] = appId;
                }
            });

            setHomeGrid(grid);
            setDockGrid(initialDock);
        }
    }, []);

    // Battery Settings
    const [batterySettings, setBatterySettings] = useState<BatterySettings>({
        level: 85, isLowPowerMode: false, health: 100, lastCharge: 95
    });

    // AOD Settings
    const [aodSettings, setAodSettings] = useState<AODSettings>({
        enabled: true,
        showNotifications: true,
        dimming: 0.7,
        notificationTypes: { phone: true, message: true, app: true },
        backgroundImage: null,
        clockStyle: 'coloros' as any, // Default to matching clock style if possible, or fallback
        showMusic: true
    });

    // Control Center Settings
    const [ccSettings, setCcSettings] = useState<ControlCenterSettings>({
        showData: true, showFlashlight: true, showDnd: true, showRotate: true, showAirplane: true, showHotspot: true, showLocation: true
    });

    // Custom Icons
    const [customIcons, setCustomIcons] = useState<CustomIconMap>({});

    const [isUnlocking, setIsUnlocking] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const [iconStyle, setIconStyle] = useState<string>('ColorOS'); 
    const [iconScale, setIconScale] = useState(DEFAULTS.iconScale);
    const [iconBorderRadius, setIconBorderRadius] = useState(DEFAULTS.borderRadius);
    
    // Device Frame State
    const [deviceColor, setDeviceColor] = useState<DeviceColor>('space_gray');
    const [deviceName, setDeviceName] = useState('guest');
    const [userName, setUserName] = useState('guest');
    const [userImage, setUserImage] = useState<string | null>(null);
    const [frameBorderRadius, setFrameBorderRadius] = useState(60);
    const [screenCornerRadius, setScreenCornerRadius] = useState(56);
    const [screenBezelWidth, setScreenBezelWidth] = useState(0);
    const [frameWidth, setFrameWidth] = useState(370);
    const [frameHeight, setFrameHeight] = useState(770);
    const [notchSettings, setNotchSettings] = useState<NotchSettings>({
        width: 24,
        height: 24,
        borderRadius: 50,
        unit: 'px'
    });
    
    // Set default animation back to iOS Authentic (Classic smooth)
    const [animationSettings, setAnimationSettings] = useState<AnimationSettings>(
        ANIMATION_PRESETS.find(p => p.name === 'iOS Authentic') || ANIMATION_PRESETS[0]
    );
    const [homeAnimationSettings, setHomeAnimationSettings] = useState<HomeScreenAnimationSettings>({
        name: 'Standard',
        duration: 0.5, 
        staggerDelay: 30, 
        bezier: 'cubic-bezier(0.34, 1.56, 0.64, 1)', 
        translateY: 0,
        blurEnabled: false, // Disabled for performance
        scaleIn: 0.8
    });

    const [lockScreenConfig, setLockScreenConfig] = useState<LockScreenConfig>({
        clockFont: "'Cairo', sans-serif", 
        clockColor: '#ffffff', 
        dateFormat: 'full', 
        clockSize: 1.0, 
        clockScaleX: 1.0,
        clockScaleY: 1.0,
        glassEffect: false,
        iosLiquidEffect: false,
        template: 'coloros',
        fingerprintStyle: 'pulse',
        fingerprintIcon: 'fingerprint',
        widgets: [],
        shortcuts: { left: 'flashlight', right: 'camera' },
        hideDate: true
    });
    
    const [launchId, setLaunchId] = useState(0);
    const [appState, setAppState] = useState<AppState>({
        isOpen: false, activeAppId: null, isClosing: false, originRect: null
    });
    
    const [controlCenterOpen, setControlCenterOpen] = useState(false);
    const cleanupTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const [isDynamicIslandExpanded, setIsDynamicIslandExpanded] = useState(false);

    // --- GESTURE STATE ---
    const touchStart = useRef<{ x: number, y: number } | null>(null);
    const isDragging = useRef(false);
    const screenRef = useRef<HTMLDivElement>(null);
    const homeBarRef = useRef<HTMLDivElement>(null);
    const appWindowContainerRef = useRef<HTMLDivElement>(null);

    // --- AUDIO LOGIC ---
    const audioRef = useRef<HTMLAudioElement>(new Audio());
    const [tracks, setTracks] = useState<Song[]>(MUSIC_TRACKS); 
    const [currentSong, setCurrentSong] = useState<Song | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // --- FULL SCREEN SYNC LOGIC ---
    useEffect(() => {
        // Sync React state with Browser API
        if (fullScreen) {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch((err) => {
                    console.log(`Error attempting to enable full-screen mode: ${err.message}`);
                });
            }
        } else {
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(err => console.log(err));
            }
        }
    }, [fullScreen]);

    useEffect(() => {
        // Listen for ESC key or other exit methods
        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                setFullScreen(false);
            }
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Setup error listener once
    useEffect(() => {
        const audio = audioRef.current;
        const handleError = () => setIsPlaying(false);
        audio.addEventListener('error', handleError);
        return () => {
            audio.removeEventListener('error', handleError);
            audio.pause();
            audio.src = '';
        };
    }, []);

    const playSong = async (song: Song) => {
        if (!song || !song.url) return;
        const audio = audioRef.current;
        if (currentSong?.id === song.id) {
            togglePlay();
            return;
        }
        setCurrentSong(song);
        setIsPlaying(true);
        try {
            audio.pause();
            audio.src = song.url;
            audio.load();
            await audio.play();
        } catch (error) {
            setIsPlaying(false);
        }
    };

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!currentSong && tracks.length > 0) {
            playSong(tracks[0]);
            return;
        }
        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            try {
                if (!audio.src) { audio.src = currentSong!.url; audio.load(); }
                await audio.play();
            } catch { setIsPlaying(false); }
        }
    };

    const playNext = () => {
        if (!currentSong || tracks.length === 0) return;
        const currentIndex = tracks.findIndex(s => s.id === currentSong.id);
        playSong(tracks[(currentIndex + 1) % tracks.length]);
    };

    const playPrev = () => {
        if (!currentSong || tracks.length === 0) return;
        const currentIndex = tracks.findIndex(s => s.id === currentSong.id);
        playSong(tracks[(currentIndex - 1 + tracks.length) % tracks.length]);
    };

    const handleAddTrack = (track: Song) => setTracks(prev => [track, ...prev]);

    useEffect(() => {
        const audio = audioRef.current;
        audio.addEventListener('ended', playNext);
        return () => audio.removeEventListener('ended', playNext);
    }, [currentSong, tracks]); 

    const currentIcons = ICON_SETS[iconStyle] || ICON_SETS['iOS'];
    const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

    // Improved getIcon to handle custom icons for all app types
    const getIcon = (appId: string, defaultIconKey: keyof typeof currentIcons | string) => {
        // 1. Check for user-defined custom icon first
        if (customIcons[appId]) return customIcons[appId];
        
        // 2. Check Store Apps
        const storeApp = STORE_APPS.find(s => s.id === appId);
        if (storeApp) return storeApp.icon;
        
        // 3. Check Theme Icons
        const icons = currentIcons as Record<string, string>;
        if (typeof defaultIconKey === 'string') {
            // If it's a key in the icon set (e.g. "CAMERA")
            if (icons[defaultIconKey]) return icons[defaultIconKey];
            // If it's a direct URL (e.g. for simple apps)
            if (defaultIconKey.startsWith('http')) return defaultIconKey;
        }
        
        // 4. Fallback
        return 'https://cdn-icons-png.flaticon.com/512/3524/3524388.png';
    };

    const handleReset = () => {
        setLockWallpaper(DEFAULTS.lockWallpaper);
        setHomeWallpaper(DEFAULTS.homeWallpaper);
        setIconScale(DEFAULTS.iconScale);
        setIconBorderRadius(DEFAULTS.borderRadius);
        setCustomIcons({});
        setIconStyle('iOS');
        setDeviceColor('space_gray');
        setDeviceName('guest');
        setUserName('guest');
        setUserImage(null);
        setDarkMode(true);
        setHideLabels(false);
        setFullScreen(false);
        setTracks(MUSIC_TRACKS); 
        setNavMode('gestures');
        setHomeGrid((() => {
            const grid = new Array(60).fill(null); // Larger grid for free placement
            // Reset to sequential
            const defaultApps = ['store', 'settings', 'photos', 'camera'];
            defaultApps.forEach((appId, index) => { grid[index] = appId; });
            return grid;
        })());
        setDockGrid(['phone', 'safari', 'messages', 'music']);
        setFolders({});
        setFakeApps({}); // Reset fake apps
        setWallpaperSettings({
            blur: 0, brightness: 1, contrast: 1, saturation: 1, grayscale: 0, sepia: 0, hueRotate: 0, invert: 0, opacity: 1, scale: 1, parallaxStrength: 20, vignette: 0, overlayColor: '#000000', overlayOpacity: 0, noise: 0
        });
        // Reset to default animation
        setAnimationSettings(ANIMATION_PRESETS.find(p => p.name === 'iOS Authentic') || ANIMATION_PRESETS[0]);
    };

    const handleInstallApp = (appId: string) => {
        if (!installedApps.includes(appId)) {
            setInstalledApps(prev => [...prev, appId]);
            const emptyIndex = homeGrid.indexOf(null);
            if (emptyIndex !== -1) {
                const newGrid = [...homeGrid];
                newGrid[emptyIndex] = appId;
                setHomeGrid(newGrid);
            }
        }
    };

    const handleAddFakeApp = (originalAppId: string) => {
        const fakeId = `fake-${Date.now()}`;
        setFakeApps(prev => ({ ...prev, [fakeId]: originalAppId }));
        
        // Find empty slot
        const emptyIndex = homeGrid.indexOf(null);
        if (emptyIndex !== -1) {
            const newGrid = [...homeGrid];
            newGrid[emptyIndex] = fakeId;
            setHomeGrid(newGrid);
        } else {
            console.warn("Grid full, cannot add fake app");
        }
    };

    // --- Uninstall App Logic ---
    const handleUninstallApp = (appId: string) => {
        if (appId === 'settings') return; // Cannot delete settings

        // 1. Remove from Installed List (if it's a real app)
        setInstalledApps(prev => prev.filter(id => id !== appId));

        // 2. Remove from Home Grid
        setHomeGrid(prev => prev.map(id => id === appId ? null : id));

        // 3. Remove from Dock Grid
        setDockGrid(prev => prev.map(id => id === appId ? null : id));

        // 4. Remove from Folders
        setFolders(prev => {
            const next = { ...prev };
            Object.keys(next).forEach(folderId => {
                next[folderId].apps = next[folderId].apps.filter(id => id !== appId);
                if (next[folderId].apps.length === 0) {
                    delete next[folderId];
                    setHomeGrid(g => g.map(gid => gid === folderId ? null : gid));
                    setDockGrid(g => g.map(gid => gid === folderId ? null : gid));
                }
            });
            return next;
        });

        // 5. If it was a fake app, remove from fakeApps mapping
        if (fakeApps[appId]) {
            const newFakes = { ...fakeApps };
            delete newFakes[appId];
            setFakeApps(newFakes);
        }
    };

    // Generate App Configs
    // Wrap ALL icons with getIcon to ensure customIcons takes precedence
    const allApps: Record<string, AppConfig> = useMemo(() => {
        const apps: Record<string, AppConfig> = {
            camera: { id: 'camera', title: t.camera, icon: getIcon('camera', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772888696/bix36l1xcytjuhpbcxzv.png'), color: '#000000', component: <CameraApp />, isDarkText: false },
            photos: { id: 'photos', title: t.photos, icon: getIcon('photos', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772888635/udjyw2n8jn4jtpyjoitl.png'), color: '#ffffff', component: <PlaceholderApp title={t.photos} /> },
            settings: { 
                id: 'settings', title: t.settings, icon: getIcon('settings', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772889114/h9wtqqwoq2k7jocgbhra.png'), 
                color: darkMode ? '#0f172a' : '#f3f4f6', // slate-900 : gray-100
                component: <SettingsApp 
                    currentWallpaper={homeWallpaper} setWallpaper={setHomeWallpaper}
                    wallpaperSettings={wallpaperSettings} setWallpaperSettings={setWallpaperSettings}
                    lockWallpaper={lockWallpaper} setLockWallpaper={setLockWallpaper}
                    currentIconStyle={iconStyle as any} setIconStyle={setIconStyle} 
                    animationSettings={animationSettings} setAnimationSettings={setAnimationSettings}
                    homeAnimationSettings={homeAnimationSettings} setHomeAnimationSettings={setHomeAnimationSettings}
                    lockScreenConfig={lockScreenConfig} setLockScreenConfig={setLockScreenConfig}
                    iconScale={iconScale} setIconScale={setIconScale}
                    darkMode={darkMode} setDarkMode={setDarkMode}
                    aodSettings={aodSettings} setAodSettings={setAodSettings}
                    ccSettings={ccSettings} setCcSettings={setCcSettings}
                    customIcons={customIcons} setCustomIcons={setCustomIcons}
                    allAppsList={installedApps.map(id => ({ id, name: id }))}
                    language={language} setLanguage={setLanguage}
                    batterySettings={batterySettings} setBatterySettings={setBatterySettings}
                    deviceColor={deviceColor} setDeviceColor={setDeviceColor}
                    hideLabels={hideLabels} setHideLabels={setHideLabels}
                    fullScreen={fullScreen} setFullScreen={setFullScreen}
                    deviceName={deviceName} setDeviceName={setDeviceName}
                    userName={userName} setUserName={setUserName}
                    userImage={userImage} setUserImage={setUserImage}
                    securitySettings={securitySettings} setSecuritySettings={setSecuritySettings}
                    navMode={navMode} setNavMode={setNavMode}
                    frameBorderRadius={frameBorderRadius} setFrameBorderRadius={setFrameBorderRadius}
                    screenCornerRadius={screenCornerRadius} setScreenCornerRadius={setScreenCornerRadius}
                    screenBezelWidth={screenBezelWidth} setScreenBezelWidth={setScreenBezelWidth}
                    notchSettings={notchSettings} setNotchSettings={setNotchSettings}
                    onLock={() => {
                        setAppState({ isOpen: false, activeAppId: null, isClosing: false, originRect: null });
                        setControlCenterOpen(false);
                        setLocked(true);
                        setIsAOD(false);
                        setIsEditing(false);
                        setLoginNotification(false);
                        playSound('lock');
                    }}
                /> 
            },
            phone: { id: 'phone', title: t.phone, icon: getIcon('phone', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772889299/r5q5lb6nevkcqqw71wyx.png'), color: darkMode ? '#000000' : '#ffffff', component: <PhoneApp darkMode={darkMode} /> },
            safari: { id: 'safari', title: t.safari, icon: getIcon('safari', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1773268467/x6xx89n93wjcgdpj967r.png'), color: '#ffffff', component: <BrowserApp /> },
            messages: { 
                id: 'messages', 
                title: t.messages, 
                icon: getIcon('messages', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772889210/fj0zgy9q50alcyywumfy.png'), 
                color: '#ffffff', 
                component: <PlaceholderApp title={t.messages} /> 
            },
            music: { 
                id: 'music', title: t.music, icon: getIcon('music', 'MUSIC'), color: '#ffffff', 
                component: <MusicApp 
                    tracks={tracks} currentSong={currentSong} isPlaying={isPlaying} 
                    onPlay={playSong} onTogglePlay={togglePlay} onNext={playNext} onPrev={playPrev} onAddTrack={handleAddTrack}
                /> 
            },
            store: { 
                id: 'store', title: t.store, icon: getIcon('store', 'STORE'), color: darkMode ? '#000000' : '#ffffff', 
                component: <StoreApp 
                    installedAppIds={installedApps} onInstall={handleInstallApp} 
                    onOpenApp={(id) => { 
                            // Logic handled in click handler usually
                    }}
                    language={language}
                    darkMode={darkMode}
                /> 
            },
            // Root Apps
            magisk: {
                id: 'magisk', title: 'Magisk', icon: getIcon('magisk', 'MAGISK'), color: '#212121',
                component: <MagiskApp onRebootRecovery={() => { setIsRecovery(true); setAppState(prev => ({...prev, isOpen: false})); }} />,
                isDarkText: false
            },
            // Updated to use getIcon for custom icon support on simple apps
            calendar: { id: 'calendar', title: 'Calendar', icon: getIcon('calendar', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772888984/brux4liqps1ak4sxheru.png'), color: 'bg-white', component: <PlaceholderApp title="Calendar" /> },
            clock: { id: 'clock', title: 'Clock', icon: getIcon('clock', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772888514/lxvhh3qqofoqpttsgszo.png'), color: 'bg-white', component: <PlaceholderApp title="Clock" /> },
            weather: { id: 'weather', title: 'Weather', icon: getIcon('weather', 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772888389/kgupqx6vhdam43n4lmq4.png'), color: 'bg-blue-400', component: <PlaceholderApp title="Weather" /> },
        };

        // Integrate Store Apps
        STORE_APPS.forEach(storeApp => {
            if (installedApps.includes(storeApp.id)) {
                const icon = getIcon(storeApp.id, storeApp.icon);
                
                if (storeApp.id === 'spotify') {
                    apps[storeApp.id] = { id: storeApp.id, title: storeApp.name, icon: icon, color: 'bg-[#121212]', component: <SpotifyApp currentSong={currentSong} isPlaying={isPlaying} onPlay={playSong} onTogglePlay={togglePlay} /> };
                } else if (storeApp.id === 'youtube') {
                    apps[storeApp.id] = { id: storeApp.id, title: storeApp.name, icon: icon, color: 'bg-[#0f0f0f]', component: <YoutubeApp /> };
                } else {
                    apps[storeApp.id] = { id: storeApp.id, title: storeApp.name, icon: icon, color: 'bg-white', component: storeApp.url ? <WebAppWrapper url={storeApp.url} /> : <PlaceholderApp title={storeApp.name} /> };
                }
            }
        });

        // Integrate Fake Apps
        Object.entries(fakeApps).forEach(([fakeId, originalId]) => {
            const originalApp = apps[originalId as string];
            if (originalApp) {
                apps[fakeId] = {
                    id: fakeId,
                    title: originalApp.title,
                    icon: getIcon(fakeId, originalApp.icon),
                    color: 'bg-white',
                    // Fake App Component: Completely White Screen
                    component: <div className="w-full h-full bg-white" />,
                    isDarkText: true
                };
            }
        });

        return apps;
    }, [t, darkMode, homeWallpaper, wallpaperSettings, lockWallpaper, iconStyle, animationSettings, homeAnimationSettings, lockScreenConfig, iconScale, aodSettings, ccSettings, customIcons, installedApps, language, batterySettings, deviceColor, hideLabels, fullScreen, deviceName, userName, userImage, securitySettings, navMode, frameBorderRadius, screenCornerRadius, screenBezelWidth, notchSettings, tracks, currentSong, isPlaying, fakeApps]);

    const openApp = (app: AppConfig, rect: DOMRect) => {
        if (isEditing) return;
        
        // Prevent opening if dragging
        if (isDragging.current) {
            return;
        }

        // Debounce opening to prevent rapid-fire issues
        if (isOpeningRef.current) return;
        isOpeningRef.current = true;
        setTimeout(() => { isOpeningRef.current = false; }, 300);

        // Force reset container styles to prevent "stuck" transforms from previous gestures
        if (appWindowContainerRef.current) {
            appWindowContainerRef.current.style.transition = 'none';
            appWindowContainerRef.current.style.transform = '';
            appWindowContainerRef.current.style.borderRadius = '';
        }

        if (appState.isOpen && !appState.isClosing && appState.activeAppId === app.id) return;

        playSound('open');
        if (cleanupTimer.current) clearTimeout(cleanupTimer.current);

        setAppState(prev => {
            const shouldUsePreviousRect = prev.isOpen && prev.isClosing && prev.activeAppId === app.id && prev.originRect;
            return {
                isOpen: true, 
                activeAppId: app.id, 
                isClosing: false, 
                originRect: shouldUsePreviousRect ? prev.originRect : rect
            };
        });

        if (!appState.isOpen || (appState.isOpen && appState.activeAppId !== app.id)) {
             setLaunchId(prev => prev + 1);
        }
    };

    const closeApp = () => {
        if (!appState.isOpen) return;
        playSound('close');
        if (cleanupTimer.current) clearTimeout(cleanupTimer.current);
        setAppState(prev => ({ ...prev, isClosing: true }));
        
        cleanupTimer.current = setTimeout(() => {
            setAppState({ isOpen: false, activeAppId: null, isClosing: false, originRect: null });
        }, (animationSettings.duration * 1000) + 50); 
    };

    const handleUnlock = () => {
        if (securitySettings.enabled && securitySettings.passcode) setShowPasscodePad(true);
        else performUnlock();
    };

    const performUnlock = () => {
        playSound('unlock');
        playSound('success');
        setShowPasscodePad(false);
        setIsUnlocking(true);
        setLocked(false);
        // setLoginNotification(true);  <-- REMOVED UI TRIGGER
        setTimeout(() => setIsUnlocking(false), homeAnimationSettings.duration * 1000 + 500);
    };

    const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
        // If navigation buttons are enabled, disable gestures for home/back
        if (navMode === 'buttons') return;

        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        touchStart.current = { x: clientX, y: clientY };
        isDragging.current = false;
        
        // Remove transition during drag for instant response
        if (homeBarRef.current) homeBarRef.current.style.transition = 'none';
        if (appWindowContainerRef.current) appWindowContainerRef.current.style.transition = 'none';
    };

    const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
        if (navMode === 'buttons' || !touchStart.current) return;

        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        const deltaY = clientY - touchStart.current.y;
        
        const rect = screenRef.current?.getBoundingClientRect();
        const currentScale = fullScreen ? 1 : containerScale;
        
        // Calculate screenHeight dynamically based on current frame size
        const screenHeight = rect ? rect.height / currentScale : (fullScreen ? window.innerHeight : frameHeight);
        
        // Calculate startY relative to the scaled container's top, then unscale it
        const startYRelative = rect ? (touchStart.current.y - rect.top) / currentScale : 0;

        // User requested to lower the drag area (avoid dock obstruction)
        // Dock is ~110px from bottom. Icons start at ~35px.
        // Reduced activation area to 60px to make it easier to trigger
        if (startYRelative > screenHeight - 60) {
            // Apply resistance/damping
            // We need to scale the delta so the UI follows the finger 1:1 visually
            const dampedDelta = (deltaY * 0.5) / currentScale; 
            
            if (Math.abs(dampedDelta) > 10) isDragging.current = true;

            if (homeBarRef.current) {
                // Limit the drag of the home bar to -10px max
                const barDelta = Math.max(dampedDelta, -10);
                homeBarRef.current.style.transform = `translate3d(0, ${barDelta}px, 0)`;
            }
            
            // ONLY animate app window if an app is actually open
            if (appWindowContainerRef.current && appState.isOpen && !appState.isClosing) {
                // Scale down slightly as we drag up
                const scale = Math.max(0.8, 1 + (dampedDelta / 1000));
                // Move up with drag (Forced GPU acceleration)
                appWindowContainerRef.current.style.transform = `translate3d(0, ${dampedDelta}px, 0) scale3d(${scale}, ${scale}, 1)`;
                // Add border radius effect
                appWindowContainerRef.current.style.borderRadius = `${Math.min(40, Math.abs(dampedDelta) / 5)}px`;
            }
        }
    };

    const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
        // Reset dragging state immediately
        const wasDragging = isDragging.current;
        isDragging.current = false;

        if (navMode === 'buttons' || !touchStart.current) return;

        const clientY = 'changedTouches' in e ? e.changedTouches[0].clientY : (e as React.MouseEvent).clientY;
        const deltaY = clientY - touchStart.current.y;
        
        const rect = screenRef.current?.getBoundingClientRect();
        const currentScale = fullScreen ? 1 : containerScale;
        
        // Calculate screen dimensions dynamically based on current frame size
        const screenHeight = rect ? rect.height / currentScale : (fullScreen ? window.innerHeight : frameHeight);
        const screenWidth = rect ? rect.width / currentScale : (fullScreen ? window.innerWidth : frameWidth);
        
        // Calculate startY relative to the scaled container's top, then unscale it
        const startYRelative = rect ? (touchStart.current.y - rect.top) / currentScale : 0;
        const startXRelative = rect ? (touchStart.current.x - rect.left) / currentScale : 0;

        // Reset Styles with transition - Faster (0.15s) to remove "delay" feeling
        if (homeBarRef.current) {
            homeBarRef.current.style.transition = 'transform 0.15s ease-out';
            homeBarRef.current.style.transform = '';
        }
        
        // Adjusted threshold: Easier swipe (from -80 to -40) and larger area (30px)
        const isHomeGesture = startYRelative > screenHeight - 60 && deltaY < -20;

        // ONLY apply app window transitions if an app is actually open
        if (appWindowContainerRef.current && appState.isOpen) {
            // If closing, match the container transition to the app close animation for smoothness
            const duration = isHomeGesture ? animationSettings.duration : 0.15;
            appWindowContainerRef.current.style.transition = `transform ${duration}s ease-out, border-radius ${duration}s ease`;
            appWindowContainerRef.current.style.transform = '';
            appWindowContainerRef.current.style.borderRadius = '';
        }

        if (isHomeGesture) handleHomeGesture();
        else if (startYRelative < 50 && deltaY > 50) {
            // Control Center (Right Side) - Allow on Lock Screen and Apps
            if (startXRelative > (fullScreen ? window.innerWidth * 0.6 : screenWidth * 0.6)) { 
                if (!isEditing) setControlCenterOpen(true); 
            }
            // Notification/Lock (Left Side) - Only when unlocked (to lock)
            else if (!locked && !controlCenterOpen && !isEditing) { 
                setLocked(true); 
                playSound('lock'); 
            }
        }
        touchStart.current = null;
    };

    const handleHomeGesture = () => {
        isDragging.current = false; // Reset drag state immediately
        if (isAOD) { setIsAOD(false); return; }
        if (locked) {
            if (securitySettings.biometricsEnabled && !showPasscodePad) {
                setFingerprintScanning(true);
                setTimeout(() => { setFingerprintScanning(false); performUnlock(); }, 600);
            } else if (!showPasscodePad) setShowPasscodePad(true);
            return;
        }
        if (controlCenterOpen) { setControlCenterOpen(false); return; }
        if (isEditing) { setIsEditing(false); return; }
        if (appState.isOpen && !appState.isClosing) closeApp();
        else if (!appState.isOpen) setCurrentPage(0); // Reset to first page
    };

    const handlePowerButton = () => {
        if (cleanupTimer.current) clearTimeout(cleanupTimer.current);
        playSound('lock');
        if (isRecovery) {
            // Power off recovery simulated
            return; 
        }
        if (appState.isOpen || !locked) {
            setAppState({ isOpen: false, activeAppId: null, isClosing: false, originRect: null });
            setControlCenterOpen(false); setLocked(true); setIsAOD(false); setIsEditing(false); setLoginNotification(false);
        } else if (isAOD) {
            setIsAOD(false);
        }
    };

    const activeApp = allApps[(appState.activeAppId as string) || ''];
    const isRTL = language === 'ar' || language === 'ur' || language === 'fa';
    const deviceTheme = DEVICE_COLORS[deviceColor] || DEVICE_COLORS['silver'];
    const shouldShowBlur = appState.isOpen && !appState.isClosing;

    const ws = wallpaperSettings;
    const isDefaultFilter = ws.blur === 0 && ws.brightness === 1 && ws.contrast === 1 && ws.saturation === 1 && ws.grayscale === 0 && ws.sepia === 0 && ws.hueRotate === 0 && ws.invert === 0;

    const wallpaperFilter = isDefaultFilter ? 'none' : `
        blur(${ws.blur}px) 
        brightness(${ws.brightness}) 
        contrast(${ws.contrast}) 
        saturate(${ws.saturation}) 
        grayscale(${ws.grayscale}) 
        sepia(${ws.sepia}) 
        hue-rotate(${ws.hueRotate}deg) 
        invert(${ws.invert})
    `;

    return (
        <div className={`flex justify-center items-center h-screen bg-[#0f172a] overflow-hidden font-['Cairo'] ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
            
            {/* Resize Control Button */}
            <button 
                onClick={() => setShowResizeModal(!showResizeModal)}
                className="fixed top-4 left-4 z-[1000] bg-white/10 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/20 transition-colors"
                title="Adjust Phone Size"
            >
                <Maximize size={20} />
            </button>

            {/* Resize Modal */}
            {showResizeModal && (
                <div className="fixed top-16 left-4 z-[1000] bg-slate-800/90 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl w-64 animate-in fade-in slide-in-from-top-4 flex flex-col gap-4">
                    
                    {/* Scale Control */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-bold text-sm">حجم الهاتف (Scale)</span>
                            <span className="text-blue-400 text-xs font-mono">{Math.round(containerScale * 100)}%</span>
                        </div>
                        <input 
                            type="range" min="0.5" max="1.5" step="0.05" value={containerScale} 
                            onChange={(e) => setContainerScale(parseFloat(e.target.value))}
                            className="w-full accent-blue-500 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                            <span>50%</span>
                            <button onClick={() => setContainerScale(1)} className="text-blue-400 hover:underline">إعادة ضبط</button>
                            <span>150%</span>
                        </div>
                    </div>

                    <hr className="border-white/10" />

                    {/* Width Control */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-bold text-sm">العرض (Width)</span>
                            <span className="text-blue-400 text-xs font-mono">{frameWidth}px</span>
                        </div>
                        <input 
                            type="range" min="300" max="600" step="10" value={frameWidth} 
                            onChange={(e) => setFrameWidth(parseInt(e.target.value))}
                            className="w-full accent-blue-500 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                            <span>300px</span>
                            <button onClick={() => setFrameWidth(370)} className="text-blue-400 hover:underline">إعادة ضبط</button>
                            <span>600px</span>
                        </div>
                    </div>

                    {/* Height Control */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-white font-bold text-sm">الطول (Height)</span>
                            <span className="text-blue-400 text-xs font-mono">{frameHeight}px</span>
                        </div>
                        <input 
                            type="range" min="600" max="1000" step="10" value={frameHeight} 
                            onChange={(e) => setFrameHeight(parseInt(e.target.value))}
                            className="w-full accent-blue-500 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                            <span>600px</span>
                            <button onClick={() => setFrameHeight(770)} className="text-blue-400 hover:underline">إعادة ضبط</button>
                            <span>1000px</span>
                        </div>
                    </div>

                </div>
            )}

            <div 
                className={`relative transition-all duration-500 ease-[cubic-bezier(0.16, 1, 0.3, 1)] ${fullScreen ? 'fixed inset-0 w-full h-full z-50 p-0 m-0' : ''}`}
                style={{ 
                    width: fullScreen ? '100%' : `${frameWidth}px`, 
                    height: fullScreen ? '100%' : `${frameHeight}px`, 
                    borderWidth: fullScreen ? '0' : '6px',
                    borderRadius: fullScreen ? '0' : `${frameBorderRadius}px`,
                    borderColor: deviceTheme.border, 
                    backgroundColor: deviceTheme.hex, 
                    boxShadow: fullScreen ? 'none' : '0 0 0 2px #d1d2d4, 0 25px 50px rgba(0,0,0,0.5), inset 0 0 8px rgba(0,0,0,0.2)', 
                    padding: fullScreen ? '0' : `${screenBezelWidth}px`,
                    transform: fullScreen ? 'none' : `scale3d(${containerScale}, ${containerScale}, 1)`,
                    transformOrigin: 'center center'
                }}
            >
                {/* Hide hardware buttons in Full Screen Mode */}
                {!fullScreen && (
                    <>
                        <div className={`absolute top-[170px] w-[4px] h-[65px] cursor-pointer active:w-[2px] z-[500] ${isRTL ? '-left-[4px] rounded-l-md' : '-right-[4px] rounded-r-md'}`} onClick={handlePowerButton} style={{ background: deviceTheme.border }}></div>
                        <div className={`absolute ${isRTL ? '-right-[4px] rounded-r-md' : '-left-[4px] rounded-l-md'} top-[150px] w-[4px] h-[50px] z-[500]`} style={{ background: deviceTheme.border }}></div>
                        <div className={`absolute ${isRTL ? '-right-[4px] rounded-r-md' : '-left-[4px] rounded-l-md'} top-[215px] w-[4px] h-[50px] z-[500]`} style={{ background: deviceTheme.border }}></div>
                        <div className={`absolute ${isRTL ? '-right-[4px] rounded-r-md' : '-left-[4px] rounded-l-md'} top-[100px] w-[4px] h-[26px] z-[500]`} style={{ background: deviceTheme.border }} />
                    </>
                )}

                <div 
                    ref={screenRef} 
                    className={`relative w-full h-full bg-black overflow-hidden border border-black shadow-inner select-none transition-all duration-500`}
                    style={{ borderRadius: fullScreen ? '0' : `${screenCornerRadius}px` }}
                    onTouchStart={handleTouchStart} 
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd} 
                    onMouseDown={handleTouchStart} 
                    onMouseMove={handleTouchMove}
                    onMouseUp={handleTouchEnd}
                >
                    {/* Boot Animation */}
                    {isBooting && (
                        <div className="absolute inset-0 z-[290] bg-black flex items-center justify-center transition-opacity duration-1000 ease-out" style={{ opacity: isBooting ? 1 : 0 }}>
                            <img 
                                src="https://res.cloudinary.com/dhlxcif1m/image/upload/v1772984794/ttklqnavo9so5htg4goi.jpg" 
                                alt="Boot Animation" 
                                className="w-full h-full object-cover animate-pulse" 
                            />
                        </div>
                    )}

                    {/* Recovery Mode Overlay */}
                    {isRecovery && <TwrpScreen onRebootSystem={() => setIsRecovery(false)} />}

                    {!isRecovery && (
                        <>
                            {/* Login Notification - REMOVED */}

                            <div className="absolute top-0 left-0 right-0 h-6 z-[200]" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onMouseDown={handleTouchStart} onMouseUp={handleTouchEnd}></div>

                            <DynamicIsland 
                                isUnlocking={isUnlocking} locked={locked} currentSong={currentSong} isPlaying={isPlaying} onTogglePlay={togglePlay} isEditing={isEditing}
                                notchSettings={notchSettings}
                                onExpandedChange={setIsDynamicIslandExpanded}
                                isBooting={isBooting}
                            />

                            {!isBooting && <StatusBar lightMode={!isAOD && appState.isOpen && activeApp?.id !== 'camera' && activeApp?.id !== 'magisk' && !darkMode && activeApp?.id !== 'messages'} batterySettings={batterySettings} isDynamicIslandExpanded={isDynamicIslandExpanded} />}
                            
                            {/* Animated Background with Advanced Settings */}
                            <div className="absolute inset-[-40px] overflow-hidden bg-black">
                                <div 
                                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                                    style={{ 
                                        backgroundImage: `url(${homeWallpaper})`, 
                                        transform: shouldShowBlur 
                                            ? `scale3d(${animationSettings.wallpaperScale || 1.1}, ${animationSettings.wallpaperScale || 1.1}, 1)` 
                                            : (isEditing 
                                                ? 'scale3d(1.0, 1.0, 1)' 
                                                : (isAOD 
                                                    ? 'scale3d(0.95, 0.95, 1)' 
                                                    : `scale3d(${ws.scale}, ${ws.scale}, 1)`
                                                )
                                            ), 
                                        willChange: 'transform, filter', 
                                        opacity: isAOD ? (aodSettings.enabled ? 1 : 0) : ws.opacity,
                                        filter: (shouldShowBlur && (animationSettings.wallpaperBlurEnabled ?? true)) ? 'blur(20px) brightness(0.9)' : wallpaperFilter
                                    }} 
                                />
                                {/* Overlay Color */}
                                <div className="absolute inset-0 pointer-events-none transition-all duration-500" style={{ backgroundColor: ws.overlayColor, opacity: ws.overlayOpacity }}></div>
                                
                                {/* Vignette */}
                                {ws.vignette > 0 && <div className="absolute inset-0 pointer-events-none transition-all duration-500" style={{ background: `radial-gradient(circle, transparent ${100 - (ws.vignette * 100)}%, black 150%)` }}></div>}
                            </div>

                            <div className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-700" style={{ opacity: isAOD ? 0.8 : 0 }}></div>

                            <div className={`relative h-full transition-all duration-700 pointer-events-auto`} style={{ opacity: isAOD ? 0 : 1, transform: isAOD ? 'scale3d(0.9, 0.9, 1)' : 'scale3d(1, 1, 1)', paddingTop: fullScreen ? '20px' : '0' }}>
                                <HomeScreen 
                                    homeGrid={homeGrid} dockGrid={dockGrid} folders={folders} setHomeGrid={setHomeGrid} setDockGrid={setDockGrid} setFolders={setFolders} allAppsMap={allApps}
                                    onOpenApp={openApp} iconStyle={iconStyle as any} activeAppId={appState.activeAppId} isClosing={appState.isClosing} iconScale={iconScale} iconBorderRadius={iconBorderRadius}
                                    isHidden={locked || isAOD} isUnlocking={isUnlocking} animationSettings={homeAnimationSettings}
                                    devAnimationSettings={animationSettings}
                                    isEditing={isEditing} setIsEditing={setIsEditing} widgets={activeWidgets} onToggleWidget={(w) => { if (activeWidgets.includes(w)) setActiveWidgets(prev => prev.filter(i => i !== w)); else setActiveWidgets(prev => [...prev, w]); }}
                                    setWallpaper={setHomeWallpaper} setIconStyle={setIconStyle} setIconScale={setIconScale} setIconBorderRadius={setIconBorderRadius} onReset={handleReset}
                                    customIcons={customIcons} setCustomIcons={setCustomIcons} hideLabels={hideLabels} setHideLabels={setHideLabels}
                                    fakeApps={fakeApps} onAddFakeApp={handleAddFakeApp}
                                    onUninstallApp={handleUninstallApp}
                                    currentPage={currentPage} setCurrentPage={setCurrentPage}
                                    navMode={navMode} setNavMode={setNavMode}
                                    frameWidth={frameWidth} setFrameWidth={setFrameWidth}
                                    frameHeight={frameHeight} setFrameHeight={setFrameHeight}
                                />
                            </div>

                            {appState.isOpen && activeApp && appState.originRect && (
                                <div ref={appWindowContainerRef} className="absolute inset-0 z-[250] overflow-hidden origin-bottom pointer-events-none">
                                    <div className={`w-full h-full pointer-events-none`}>
                                        <AppWindow 
                                            key={`${activeApp.id}-${launchId}`} 
                                            app={activeApp} 
                                            originRect={appState.originRect} 
                                            onClose={closeApp} 
                                            isClosing={appState.isClosing} 
                                            iconStyle={iconStyle as any} 
                                            animationSettings={animationSettings} 
                                            iconScale={iconScale} 
                                            iconBorderRadius={iconBorderRadius}
                                            containerScale={fullScreen ? 1 : containerScale}
                                            navMode={navMode}
                                        />
                                    </div>
                                </div>
                            )}

                            <ControlCenter 
                                isOpen={controlCenterOpen} 
                                onClose={() => setControlCenterOpen(false)} 
                                settings={ccSettings} 
                                currentSong={currentSong} 
                                isPlaying={isPlaying} 
                                onTogglePlay={togglePlay} 
                                onNext={playNext} 
                                onPrev={playPrev} 
                                animationSettings={animationSettings} // Pass animation settings
                            />
                            {locked && <LockScreen onUnlock={handleUnlock} wallpaper={lockWallpaper} config={lockScreenConfig} onUpdateConfig={setLockScreenConfig} onUpdateWallpaper={setLockWallpaper} securitySettings={securitySettings} showPasscode={showPasscodePad} onPasscodeSuccess={performUnlock} onCancelPasscode={() => setShowPasscodePad(false)} isScanningFingerprint={fingerprintScanning} isAOD={isAOD} onWake={() => setIsAOD(false)} onSleep={() => setIsAOD(true)} batterySettings={batterySettings} />}
                            
                            {/* Always On Display Component */}
                            {isAOD && (
                                <AlwaysOnDisplay 
                                    onWake={() => setIsAOD(false)} 
                                    settings={aodSettings} 
                                    currentSong={currentSong} 
                                    isPlaying={isPlaying} 
                                    wallpaper={lockWallpaper}
                                />
                            )}
                            
                            {isAOD && !aodSettings.enabled && <div className="absolute inset-0 bg-black z-[200] cursor-pointer" onClick={() => setIsAOD(false)}></div>}

                            {/* Navigation Bar (Conditional) */}
                            {!isBooting && !isAOD && !isRecovery && (
                                navMode === 'gestures' ? (
                                    <div className="absolute bottom-0 left-0 right-0 h-9 z-[9999] flex justify-center items-end pb-2 pointer-events-none">
                                        <div ref={homeBarRef} className={`w-[130px] h-[5px] rounded-full shadow-sm transition-colors duration-300 ${appState.isOpen && activeApp?.color === 'bg-white' ? 'bg-black' : 'bg-white'}`}></div>
                                    </div>
                                ) : (
                                    !locked && (
                                        <div 
                                            className="absolute bottom-0 left-0 right-0 h-16 z-[9999] flex justify-around items-center pointer-events-auto bg-transparent"
                                        >
                                            <div className="relative w-full h-full flex items-center justify-center translate-y-[10%]">
                                                <div className={`absolute inset-0 flex transition-[filter] duration-300 ${appState.isOpen && activeApp?.color === 'bg-white' ? 'invert' : ''}`}>
                                                    {/* Menu / Recents / Control Center */}
                                                    <button 
                                                        className="flex-1 h-full flex items-center justify-center active:scale-95 transition-transform rounded-full"
                                                        onClick={() => { playSound('tap'); setControlCenterOpen(true); }}
                                                    >
                                                        <div className="w-5 h-5 border-2 border-current rounded-[2px]"></div>
                                                    </button>

                                                    {/* Home */}
                                                    <button 
                                                        className="flex-1 h-full flex items-center justify-center active:scale-95 transition-transform rounded-full"
                                                        onClick={() => { playSound('tap'); handleHomeGesture(); }}
                                                    >
                                                        <div className="w-5 h-5 border-2 border-current rounded-full"></div>
                                                    </button>

                                                    {/* Back */}
                                                    <button 
                                                        className="flex-1 h-full flex items-center justify-center active:scale-95 transition-transform rounded-full"
                                                        onClick={() => {
                                                            playSound('tap');
                                                            if(appState.isOpen) closeApp(); 
                                                        }}
                                                    >
                                                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[12px] border-r-current"></div>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )
                            )}
                        </>
                    )}
                </div>
            </div>
            <style>{`
                @keyframes shimmer {
                    0% { transform: translate3d(-100%, 0, 0) skewX(12deg); }
                    100% { transform: translate3d(200%, 0, 0) skewX(12deg); }
                }
            `}</style>
        </div>
    );
};

export default App;
