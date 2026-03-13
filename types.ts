
import React from 'react';

export interface AppConfig {
    id: string;
    title: string;
    icon: string; // URL
    color: string; // Background color for the launch animation
    component: React.ReactNode;
    isDarkText?: boolean;
    url?: string; // For web apps installed from store
}

export interface AppState {
    isOpen: boolean;
    activeAppId: string | null;
    isClosing: boolean;
    originRect: DOMRect | null;
}

export interface Folder {
    id: string;
    title: string;
    apps: string[]; // Array of App IDs
}

export interface Wallpaper {
    id: string;
    url: string;
    thumb: string;
    name: string;
    hideTime?: boolean; // If true, hides clock/shortcuts on lockscreen
}

export interface WallpaperSettings {
    blur: number; // 0-20px
    brightness: number; // 0.5 - 1.5
    contrast: number; // 0.5 - 1.5
    saturation: number; // 0 - 2
    grayscale: number; // 0 - 1
    sepia: number; // 0 - 1
    hueRotate: number; // 0 - 360deg
    invert: number; // 0 - 1
    opacity: number; // 0 - 1
    scale: number; // 1 - 1.5 (Zoom)
    parallaxStrength: number; // 0 - 50px
    vignette: number; // 0 - 1
    overlayColor: string; // Hex
    overlayOpacity: number; // 0 - 1
    noise: number; // 0 - 1
}

export type IconStyleName = 'iOS' | 'One UI' | 'Pixel' | 'HyperOS' | 'ColorOS' | 'XOS' | 'OxygenOS';

export interface IconStyleConfig {
    name: IconStyleName;
    borderRadius: string;
    scale: number; // Slight scale adjustments for different packs
    zoom?: number; // Internal background zoom (percentage) to crop borders e.g., 120
}

export interface Theme {
    id: string;
    name: string;
    wallpaperId: string;
    iconStyle: IconStyleName;
    previewColor: string;
}

export type ControlCenterAnimType = 'slide' | 'zoom' | 'elastic' | 'fade';
export type AppCloseStyle = 'morph' | 'fade' | 'scale' | 'samsung_squash' | 'ORX';

export interface AnimationSettings {
    name?: string; // Optional name for presets
    description?: string; // Optional description for presets
    duration: number; // in seconds, e.g., 0.5
    tension?: number; // visual representation for bezier
    friction?: number; // visual representation for bezier
    bezier: string; // css string e.g., "cubic-bezier(...)"
    windowBorderRadius?: number; // Target border radius for the open app window
    iconLayerRatio?: number; // 0.0 to 1.0 (Percentage of duration where icon is visible vs app content)
    
    // NEW SETTINGS
    appOpenScale?: number; // Initial scale of window content (0.5 to 1.5)
    wallpaperScale?: number; // Scale of wallpaper when app opens (e.g. 1.1 for 110%)
    controlCenterType?: ControlCenterAnimType; // Animation style for CC
    appCloseStyle?: AppCloseStyle;
    iconZoomEnabled?: boolean; // Toggle icon zoom animation
    wallpaperBlurEnabled?: boolean; // Toggle wallpaper blur when app opens

    // 15 NEW DEVELOPER ANIMATION SETTINGS
    springStiffness?: number; // 100 - 500
    springDamping?: number; // 10 - 100
    springMass?: number; // 0.5 - 2.0
    appLaunchScale?: number; // 0.5 - 1.2
    appCloseScale?: number; // 0.5 - 1.2
    iconPressScale?: number; // 0.8 - 1.0
    folderAnimationType?: 'zoom' | 'slide' | 'fade';
    dockBounceEnabled?: boolean;
    wallpaperParallaxFactor?: number; // 0 - 50
    appWindowBorderRadius?: number; // 0 - 50
    initialBorderRadius?: number; // Border radius at the start of animation
    mainBorderRadius?: number; // Border radius when fully open
    windowBorderRadiusStart?: number;
    windowBorderRadiusMiddle?: number;
    windowBorderRadiusEnd?: number;
    wallpaperMoveStrength?: number;
    iconBounceStrength?: number;
    iconBounceDuration?: number;
    appOpeningFlashEnabled?: boolean;
    iconStaggerDelay?: number; // 0 - 100ms
    notificationAnimationType?: 'slide' | 'scale' | 'fade';
    controlCenterBlur?: number; // 0 - 50px
    unlockAnimationType?: 'slide_up' | 'fade' | 'zoom';
    taskSwitcherDepth?: number; // 0 - 1
    smoothnessLevel?: number; // 0 - 100 (Programmatic Smoothness)
    processingEngine?: 'light' | 'medium' | 'heavy' | 'ultra'; // Force GPU/CPU processing levels
}

export interface HomeScreenAnimationSettings {
    name?: string;
    duration: number; // seconds
    staggerDelay: number; // ms
    bezier: string;
    translateY: number; // pixels
    blurEnabled?: boolean; // Toggle parallax blur
    scaleIn?: number; // Initial scale when hidden (0.0 to 1.0) for depth effect
}

// Updated Layouts/Themes
export type LockScreenLayout = 'classic' | 'modern' | 'sidebar' | 'boxed' | 'huge' | 'minimal' | 'coloros';

// Fingerprint specific types
export type FingerprintStyle = 'pulse' | 'neon' | 'ripple' | 'helix' | 'flash' | 'none' | 'circuit' | 'solar' | 'quantum';
export type FingerprintIcon = 'fingerprint' | 'ring' | 'circle' | 'face';

// NEW: Widgets and Shortcuts types
export type LockScreenWidget = 'weather' | 'battery' | 'calendar' | 'fitness';
export type LockScreenShortcut = 'flashlight' | 'camera' | 'phone' | 'none';

export interface LockScreenConfig {
    clockFont: string;
    clockColor: string;
    dateFormat: 'full' | 'short' | 'simple';
    clockSize?: number; // Overall Scale
    clockScaleX?: number; // Stretch Width (NEW)
    clockScaleY?: number; // Stretch Height (NEW)
    clockWeight?: number; // Font Weight (100-900)
    glassEffect?: boolean; // New Blur Effect
    iosLiquidEffect?: boolean; // NEW: iOS 26 Liquid Glass Effect
    template?: LockScreenLayout; // Layout Template
    fingerprintStyle?: FingerprintStyle; // Fingerprint Animation Style
    fingerprintIcon?: FingerprintIcon; // Fingerprint Icon Shape
    widgets?: LockScreenWidget[]; // Array of active widgets
    shortcuts?: { left: LockScreenShortcut, right: LockScreenShortcut }; // Bottom shortcuts
    hideDate?: boolean; // Toggle to hide the date
}

export type AODClockStyle = 'classic' | 'digital_bold' | 'analog' | 'text_stacked' | 'origin_textile' | 'origin_glass';

export interface AODSettings {
    enabled: boolean;
    showNotifications: boolean;
    dimming: number; // 0.1 to 1.0 opacity
    notificationTypes?: {
        phone: boolean;
        message: boolean;
        app: boolean;
    };
    backgroundImage?: string | null; // Custom Image for AOD
    clockStyle: AODClockStyle;
    showMusic: boolean;
    showWallpaper?: boolean; // Enable Full Screen AOD (Wallpaper background)
}

export interface ControlCenterSettings {
    showData: boolean;
    showFlashlight: boolean;
    showDnd: boolean;
    showRotate: boolean;
    showAirplane: boolean;
    showHotspot: boolean;
    showLocation: boolean;
}

export interface SecuritySettings {
    enabled: boolean;
    passcode: string; // '0000'
    biometricsEnabled: boolean; // Touch ID
}

export type WidgetType = 'weather' | 'clock' | 'battery';

export type CustomIconMap = Record<string, string>; // appId -> imageUrl

export interface StoreItem {
    id: string;
    name: string;
    icon: string;
    category: 'Social' | 'Games' | 'Entertainment' | 'Utility';
    description: string;
    url?: string; // If it's a web wrapper
    componentName?: string; // If it's a built-in react component
}

export type LanguageCode = 'ar' | 'en' | 'fr' | 'es' | 'de' | 'it' | 'pt' | 'ru' | 'tr' | 'zh' | 'ja' | 'ko' | 'hi' | 'bn' | 'ur' | 'fa' | 'id' | 'ms' | 'vi' | 'th';

export interface BatterySettings {
    level: number;
    isLowPowerMode: boolean;
    health: number;
    lastCharge: number; // percentage
}

export interface Song {
    id: string;
    title: string;
    artist: string;
    cover: string;
    url: string; // MP3 URL
    duration: string;
}

export type DeviceColor = 'space_gray' | 'silver' | 'gold' | 'rose_gold';

export interface NotchSettings {
    width: number;
    height: number;
    borderRadius: number;
    unit: 'px' | '%';
}

export interface SettingsAppProps {
    currentWallpaper: string;
    setWallpaper: (url: string) => void;
    wallpaperSettings: WallpaperSettings;
    setWallpaperSettings: (settings: WallpaperSettings) => void;
    lockWallpaper: string;
    setLockWallpaper: (url: string) => void;
    currentIconStyle: IconStyleName;
    setIconStyle: (style: string) => void;
    animationSettings: AnimationSettings;
    setAnimationSettings: (settings: AnimationSettings) => void;
    homeAnimationSettings: HomeScreenAnimationSettings;
    setHomeAnimationSettings: (settings: HomeScreenAnimationSettings) => void;
    lockScreenConfig: LockScreenConfig;
    setLockScreenConfig: (config: LockScreenConfig) => void;
    iconScale: number;
    setIconScale: (scale: number) => void;
    darkMode: boolean;
    setDarkMode: (mode: boolean) => void;
    aodSettings: AODSettings;
    setAodSettings: (settings: AODSettings) => void;
    ccSettings: ControlCenterSettings;
    setCcSettings: (settings: ControlCenterSettings) => void;
    customIcons: CustomIconMap;
    setCustomIcons: (icons: CustomIconMap) => void;
    allAppsList: { id: string, name: string }[];
    language: LanguageCode;
    setLanguage: (lang: LanguageCode) => void;
    batterySettings: BatterySettings;
    setBatterySettings: (settings: BatterySettings) => void;
    deviceColor: DeviceColor;
    setDeviceColor: (color: DeviceColor) => void;
    hideLabels: boolean;
    setHideLabels: (hide: boolean) => void;
    fullScreen: boolean;
    setFullScreen: (full: boolean) => void;
    deviceName: string;
    setDeviceName: (name: string) => void;
    userName: string;
    setUserName: (name: string) => void;
    userImage: string | null;
    setUserImage: (image: string | null) => void;
    securitySettings: SecuritySettings;
    setSecuritySettings: (settings: SecuritySettings) => void;
    onLock: () => void;
    navMode: 'gestures' | 'buttons';
    setNavMode: (mode: 'gestures' | 'buttons') => void;
    frameBorderRadius: number;
    setFrameBorderRadius: (radius: number) => void;
    screenCornerRadius: number;
    setScreenCornerRadius: (radius: number) => void;
    screenBezelWidth: number;
    setScreenBezelWidth: (width: number) => void;
    notchSettings: NotchSettings;
    setNotchSettings: (settings: NotchSettings) => void;
}

export interface StoreAppProps {
    installedAppIds: string[];
    onInstall: (appId: string) => void;
    onOpenApp: (appId: string) => void;
    language: LanguageCode;
    darkMode?: boolean;
    onOpenExternal: (url: string) => void;
}

export interface PhoneAppProps {
    darkMode?: boolean;
}
