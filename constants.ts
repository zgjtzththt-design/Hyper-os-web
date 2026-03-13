
import { Wallpaper, IconStyleConfig, AnimationSettings, StoreItem, LanguageCode, Song, DeviceColor, Theme, HomeScreenAnimationSettings } from './types';

export const DEVICE_COLORS: Record<DeviceColor, { name: string, hex: string, border: string, front: string }> = {
    'space_gray': { name: 'Space Gray', hex: '#38383a', border: '#1f1f21', front: '#000000' },
    'silver': { name: 'Silver', hex: '#e3e4e6', border: '#d1d2d4', front: '#ffffff' },
    'gold': { name: 'Gold', hex: '#e6cfaf', border: '#d4bd9b', front: '#ffffff' },
    'rose_gold': { name: 'Rose Gold', hex: '#eeb5b0', border: '#dca39e', front: '#ffffff' },
};

export const WALLPAPERS: Wallpaper[] = [
    {
        id: 'coloros_reddit',
        url: 'https://i.redd.it/v6mh9r01cdyf1.jpg',
        thumb: 'https://i.redd.it/v6mh9r01cdyf1.jpg',
        name: 'ColorOS 16 Ref',
        hideTime: true
    },
    {
        id: 'new_custom',
        url: 'https://pbs.twimg.com/media/GnJphaGbMAEAnbD.jpg',
        thumb: 'https://pbs.twimg.com/media/GnJphaGbMAEAnbD.jpg',
        name: 'Abstract Blue'
    },
    {
        id: 'gold_airy',
        url: 'https://applescoop.org/image/wallpapers/iphone/gold-airy-fabric-dark-mode-vivo-stock-default-origin-os-funtouch-os-google-android-03-11-2024-1730668394-hd-wallpaper.jpeg',
        thumb: 'https://applescoop.org/image/wallpapers/iphone/gold-airy-fabric-dark-mode-vivo-stock-default-origin-os-funtouch-os-google-android-03-11-2024-1730668394-hd-wallpaper.jpeg',
        name: 'Gold Airy'
    },
    {
        id: 'blue_airy',
        url: 'https://applescoop.org/image/wallpapers/iphone/blue-airy-fabric-light-mode-vivo-stock-default-origin-os-funtouch-os-google-android-03-11-2024-1730668392-hd-wallpaper.jpeg',
        thumb: 'https://applescoop.org/image/wallpapers/iphone/blue-airy-fabric-light-mode-vivo-stock-default-origin-os-funtouch-os-google-android-03-11-2024-1730668392-hd-wallpaper.jpeg',
        name: 'Blue Airy'
    },
    {
        id: 'coloros16_smooth',
        url: 'https://www.oppo.com/content/dam/oppo/event-page-asset/coloros16/en/v1/assets/images-smooth-mo-title-bg-1-d1459b.jpg.webp',
        thumb: 'https://www.oppo.com/content/dam/oppo/event-page-asset/coloros16/en/v1/assets/images-smooth-mo-title-bg-1-d1459b.jpg.webp',
        name: 'ColorOS 16 Smooth'
    },
    {
        id: 'coloros16_ai',
        url: 'https://www.oppo.com/content/dam/oppo/event-page-asset/coloros16/mkt/en/v1/assets/images-ai-mo-title-bg-1-d8719c.jpg.webp',
        thumb: 'https://www.oppo.com/content/dam/oppo/event-page-asset/coloros16/mkt/en/v1/assets/images-ai-mo-title-bg-1-d8719c.jpg.webp',
        name: 'ColorOS 16 AI'
    },
    {
        id: 'originos6',
        url: 'https://wallpapers.ispazio.net/wp-content/uploads/2025/10/OriginOS-6-Wallpaper-16.jpg',
        thumb: 'https://wallpapers.ispazio.net/wp-content/uploads/2025/10/OriginOS-6-Wallpaper-16.jpg',
        name: 'OriginOS 6'
    },
    {
        id: 'coloros14',
        url: 'https://wallpapers.ispazio.net/wp-content/uploads/2024/01/ColorOS-14-Wallpaper-1.jpg',
        thumb: 'https://wallpapers.ispazio.net/wp-content/uploads/2024/01/ColorOS-14-Wallpaper-1.jpg',
        name: 'ColorOS 14'
    },
    {
        id: 'abstract_orange',
        url: 'https://wallpapercg.com/media/ts_orig/33232.webp',
        thumb: 'https://wallpapercg.com/media/ts_orig/33232.webp',
        name: 'Abstract Flow'
    },
    {
        id: '1',
        url: 'https://purewall.fr/wp-content/uploads/2025/09/Gemini_Generated_Image_tl8nf8tl8nf8tl8n-pica.webp',
        thumb: 'https://purewall.fr/wp-content/uploads/2025/09/Gemini_Generated_Image_tl8nf8tl8nf8tl8n-pica.webp',
        name: 'Default Blue'
    },
    {
        id: 'new1',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776321/vnwhxmyp4bcnnzbi4g8t.png',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776321/vnwhxmyp4bcnnzbi4g8t.png',
        name: 'HyperOS Flow'
    },
    {
        id: 'new2',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776307/xxxvrxhg2zoy01quub2q.png',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776307/xxxvrxhg2zoy01quub2q.png',
        name: 'Dark Dunes'
    },
    {
        id: 'new3',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776315/h3jt1kxazdpvlgo9adw4.jpg',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776315/h3jt1kxazdpvlgo9adw4.jpg',
        name: 'Serene Lake'
    },
    {
        id: 'new4',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776289/coyuznov5a5v4ivl9uu4.png',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767776289/coyuznov5a5v4ivl9uu4.png',
        name: 'Color Burst'
    },
    {
        id: '2',
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop',
        name: 'Abstract Fluid'
    },
    {
        id: '3',
        url: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2670&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=300&auto=format&fit=crop',
        name: 'Dark Mountains'
    },
    {
        id: '4',
        url: 'https://images.unsplash.com/photo-1518065890868-e366a6a97801?q=80&w=2619&auto=format&fit=crop',
        thumb: 'https://images.unsplash.com/photo-1518065890868-e366a6a97801?q=80&w=300&auto=format&fit=crop',
        name: 'City Lights'
    },
    {
        id: 'gt1',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772650355/oekh9lzjkd1vfdwctuap.png',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772650355/oekh9lzjkd1vfdwctuap.png',
        name: 'GT 1'
    },
    {
        id: 'gt2',
        url: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772650395/cgjcutmmlgwdsbwnools.png',
        thumb: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1772650395/cgjcutmmlgwdsbwnools.png',
        name: 'GT 2'
    }
];

export const LIVE_WALLPAPERS: Wallpaper[] = [
    {
        id: 'live1',
        url: 'https://cdn.pixabay.com/video/2021/04/30/72628-543788220_tiny.mp4',
        thumb: 'https://images.pexels.com/photos/72628/pexels-photo-72628.jpeg?auto=compress&cs=tinysrgb&w=300', // Placeholder thumb
        name: 'Color Ink Flow'
    },
    {
        id: 'live2',
        url: 'https://cdn.pixabay.com/video/2023/10/26/186638-878456430_tiny.mp4',
        thumb: 'https://images.pexels.com/photos/186638/pexels-photo-186638.jpeg?auto=compress&cs=tinysrgb&w=300',
        name: 'Neon Tunnel'
    },
    {
        id: 'live3',
        url: 'https://cdn.pixabay.com/video/2022/11/04/137812-767417937_tiny.mp4',
        thumb: 'https://images.pexels.com/photos/137812/pexels-photo-137812.jpeg?auto=compress&cs=tinysrgb&w=300',
        name: 'Abstract Waves'
    },
    {
        id: 'live4',
        url: 'https://cdn.pixabay.com/video/2020/05/25/40139-424930368_tiny.mp4',
        thumb: 'https://images.pexels.com/photos/40139/pexels-photo-40139.jpeg?auto=compress&cs=tinysrgb&w=300',
        name: 'Dark Rain'
    }
];

export const HOME_THEMES: Theme[] = [
    { id: 't8', name: 'ColorOS 16 Fluid', wallpaperId: 'coloros_reddit', iconStyle: 'ColorOS', previewColor: 'bg-orange-500' },
    { id: 't1', name: 'iOS Classic', wallpaperId: '1', iconStyle: 'iOS', previewColor: 'bg-blue-500' },
    { id: 't2', name: 'Dark Mode', wallpaperId: '3', iconStyle: 'ColorOS', previewColor: 'bg-gray-800' },
    { id: 't3', name: 'Neon City', wallpaperId: '4', iconStyle: 'XOS', previewColor: 'bg-purple-600' },
    { id: 't4', name: 'Minimal', wallpaperId: '2', iconStyle: 'One UI', previewColor: 'bg-teal-400' },
    { id: 't5', name: 'Forest', wallpaperId: 'new3', iconStyle: 'HyperOS', previewColor: 'bg-green-600' },
    { id: 't6', name: 'Sunset', wallpaperId: 'new2', iconStyle: 'Pixel', previewColor: 'bg-orange-500' },
    { id: 't7', name: 'Abstract', wallpaperId: 'new4', iconStyle: 'ColorOS', previewColor: 'bg-pink-500' }
];

export const ICONS = {
    CAMERA: 'https://cdn-icons-png.flaticon.com/512/685/685655.png',
    PHOTOS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1766489743/kfhvlsdnrflhudvadpdz.png',
    PHONE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1766489790/cqknd2cdr7fmt83prmz3.png',
    MESSAGES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1766489790/cqknd2cdr7fmt83prmz3.png',
    SETTINGS: 'https://cdn-icons-png.flaticon.com/512/3067/3067451.png',
    SAFARI: 'https://cdn-icons-png.flaticon.com/512/5968/5968793.png',
    STORE: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/App_Store_%28iOS%29.svg/512px-App_Store_%28iOS%29.svg.png', 
    MUSIC: 'https://cdn-icons-png.flaticon.com/512/3067/3067260.png',
    MAGISK: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png', 
    FILES: 'https://cdn-icons-png.flaticon.com/512/3767/3767084.png' 
};

export const ICON_SETS: Record<string, typeof ICONS> = {
    'iOS': ICONS,
    'One UI': {
        CAMERA: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768663/ptlqubpwrmzxohroirvs.png',
        PHOTOS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768685/z3kfmhiqworcwkstduf5.png',
        PHONE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768729/c8gbfuaaribmkz5fvgml.png',
        MESSAGES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768708/jxmgvxy3zb97apuwywex.png',
        SETTINGS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768642/sbcqi8pxchb2z3mtixaf.png',
        SAFARI: 'https://cdn-icons-png.flaticon.com/512/5968/5968793.png', 
        STORE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767768642/sbcqi8pxchb2z3mtixaf.png',
        MUSIC: 'https://cdn-icons-png.flaticon.com/512/3067/3067260.png',
        MAGISK: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png',
        FILES: ICONS.FILES
    },
    'ColorOS': {
        PHONE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1771072598/cx3duujusyftxdblkby1.png',
        MESSAGES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767777515/jpdbah9oohryr1vkwknz.png',
        SETTINGS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1771072561/zoijkt604zeltcwjbxnw.png',
        CAMERA: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1768048787/m9dm3cjyfgfbiewthol1.png',
        PHOTOS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767777474/gjuqsbchenyaxid0equu.png',
        SAFARI: 'https://cdn-icons-png.flaticon.com/512/5968/5968793.png',
        STORE: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/App_Store_%28iOS%29.svg/512px-App_Store_%28iOS%29.svg.png',
        MUSIC: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1771072685/aog4mfmoiruzxrfcmx8j.png',
        MAGISK: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png',
        FILES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1771072721/lydp4z8b2ycnvl8bjkc4.png'
    },
    'OxygenOS': {
        PHONE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767899499/xcta49vkyovnlmk1mwku.png',
        MESSAGES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767899482/tpqdd7dlyveywfolsqth.png',
        SETTINGS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767899513/odfk1lscvr7vk5tflg96.png',
        CAMERA: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767899488/vldg2lxnese1kvsdovnh.png',
        PHOTOS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767899449/v4e6so6gezcrntz7rbza.png',
        SAFARI: 'https://cdn-icons-png.flaticon.com/512/5968/5968793.png',
        STORE: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/App_Store_%28iOS%29.svg/512px-App_Store_%28iOS%29.svg.png',
        MUSIC: 'https://cdn-icons-png.flaticon.com/512/3067/3067260.png',
        MAGISK: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png',
        FILES: ICONS.FILES
    },
    'XOS': {
        CAMERA: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767909200/pfknh4vc6e0e6dye7epl.png',
        PHOTOS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767909184/cteka0mgltd9ltx8ekqa.png',
        SETTINGS: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767909162/iwuxvrwmqzt63hkop4ow.png',
        PHONE: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767909124/dw68cipk51ruszqshof5.png',
        MESSAGES: 'https://res.cloudinary.com/dhlxcif1m/image/upload/v1767909112/h8snieht6o1fevglarsg.png',
        SAFARI: 'https://cdn-icons-png.flaticon.com/512/5968/5968793.png',
        STORE: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/App_Store_%28iOS%29.svg/512px-App_Store_%28iOS%29.svg.png',
        MUSIC: 'https://cdn-icons-png.flaticon.com/512/3067/3067260.png',
        MAGISK: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Magisk_Logo.png',
        FILES: ICONS.FILES
    },
    'HyperOS': ICONS,
    'Pixel': ICONS,
};

export const ICON_STYLES: IconStyleConfig[] = [
    { name: 'iOS', borderRadius: '22%', scale: 1.0, zoom: 100 },
    { name: 'One UI', borderRadius: '40%', scale: 0.95, zoom: 115 },
    { name: 'Pixel', borderRadius: '50%', scale: 0.95, zoom: 100 },
    { name: 'HyperOS', borderRadius: '22%', scale: 1.0, zoom: 100 },
    { name: 'ColorOS', borderRadius: '25%', scale: 1.0, zoom: 100 },
    { name: 'XOS', borderRadius: '30%', scale: 1.0, zoom: 100 },
    { name: 'OxygenOS', borderRadius: '50%', scale: 1.0, zoom: 100 }
];

export const ANIMATION_PRESETS: AnimationSettings[] = [
    { name: 'Ultra Fluid (Custom)', description: 'Maximum responsiveness with custom bezier curves.', duration: 0.5, tension: 0, friction: 0, bezier: 'cubic-bezier(0.05, 0.55, 0.20, 0.95)', windowBorderRadius: 42, windowBorderRadiusStart: 42, windowBorderRadiusMiddle: 30, windowBorderRadiusEnd: 42, iconLayerRatio: 0.3, appOpenScale: 0.86, wallpaperScale: 1.1, wallpaperMoveStrength: 20, controlCenterType: 'slide', appCloseStyle: 'samsung_squash', iconBounceStrength: 1.0, iconBounceDuration: 0.4 },
    { name: 'Smooth Engine v1', description: 'Programmatic smoothness optimized for 60fps+ interaction.', duration: 0.48, tension: 0, friction: 0, bezier: 'cubic-bezier(0.1, 0.9, 0.2, 1)', windowBorderRadius: 44, iconLayerRatio: 0.2, appOpenScale: 0.9, wallpaperScale: 1.05, controlCenterType: 'slide', appCloseStyle: 'morph' },
    { name: 'Fluid Motion v2', description: 'Advanced interpolation for natural-feeling transitions.', duration: 0.52, tension: 0, friction: 0, bezier: 'cubic-bezier(0.2, 1, 0.3, 1)', windowBorderRadius: 48, iconLayerRatio: 0.15, appOpenScale: 0.88, wallpaperScale: 1.1, controlCenterType: 'elastic', appCloseStyle: 'samsung_squash' },
    { name: 'Responsive Core', description: 'Zero-latency feel with tight spring physics.', duration: 0.4, tension: 0.8, friction: 0.9, bezier: 'cubic-bezier(0, 0, 0.2, 1)', windowBorderRadius: 40, iconLayerRatio: 0.1, appOpenScale: 0.95, wallpaperScale: 1.0, controlCenterType: 'zoom', appCloseStyle: 'scale' },
    { 
        name: 'HyperOS', 
        duration: 0.55, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.15, 0.9, 0.25, 1)', 
        windowBorderRadius: 44, 
        windowBorderRadiusStart: 44,
        windowBorderRadiusMiddle: 35,
        windowBorderRadiusEnd: 44,
        iconLayerRatio: 0.15, 
        appOpenScale: 0.9, 
        wallpaperScale: 1.02, 
        wallpaperMoveStrength: 10,
        controlCenterType: 'slide', 
        appCloseStyle: 'morph',
        iconBounceStrength: 0.8,
        iconBounceDuration: 0.35
    },
    { 
        name: 'One UI 6 (Custom)', 
        duration: 0.5, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.05, 0.55, 0.20, 0.95)', 
        windowBorderRadius: 38, 
        windowBorderRadiusStart: 38,
        windowBorderRadiusMiddle: 25,
        windowBorderRadiusEnd: 38,
        iconLayerRatio: 0.3, 
        appOpenScale: 0.86, 
        wallpaperScale: 1.1, 
        wallpaperMoveStrength: 25,
        controlCenterType: 'slide', 
        appCloseStyle: 'samsung_squash',
        iconBounceStrength: 1.2,
        iconBounceDuration: 0.45
    },
    { 
        name: 'One UI 6 (Custom Config)', 
        duration: 0.5, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.05, 0.55, 0.20, 0.95)', 
        windowBorderRadius: 32, 
        windowBorderRadiusStart: 32,
        windowBorderRadiusMiddle: 20,
        windowBorderRadiusEnd: 32,
        iconLayerRatio: 0.3, 
        appOpenScale: 0.86, 
        wallpaperScale: 1.1, 
        wallpaperMoveStrength: 30,
        controlCenterType: 'slide', 
        appCloseStyle: 'samsung_squash',
        iconBounceStrength: 1.5,
        iconBounceDuration: 0.5
    },
    { name: 'iOS Authentic', description: 'The classic, smooth iOS experience.', duration: 0.55, tension: 0, friction: 0, bezier: 'cubic-bezier(0.32, 0.72, 0, 1)', windowBorderRadius: 55, windowBorderRadiusStart: 55, windowBorderRadiusMiddle: 45, windowBorderRadiusEnd: 55, iconLayerRatio: 0.0, appOpenScale: 1.0, wallpaperScale: 1.2, wallpaperMoveStrength: 15, controlCenterType: 'elastic', appCloseStyle: 'morph', iconBounceStrength: 0.5, iconBounceDuration: 0.3 },
    { name: 'OriginOS 5 (Fluid)', description: 'Ultra-fluid transitions with high responsiveness.', duration: 0.6, tension: 0, friction: 0, bezier: 'cubic-bezier(0.1, 0.9, 0.2, 1)', windowBorderRadius: 48, windowBorderRadiusStart: 48, windowBorderRadiusMiddle: 35, windowBorderRadiusEnd: 48, iconLayerRatio: 0.25, appOpenScale: 0.85, wallpaperScale: 1.15, wallpaperMoveStrength: 30, controlCenterType: 'zoom', appCloseStyle: 'samsung_squash', iconBounceStrength: 1.3, iconBounceDuration: 0.5 },
    { name: 'HyperOS 2.0 (Smooth)', description: 'Balanced smoothness and speed.', duration: 0.5, tension: 0, friction: 0, bezier: 'cubic-bezier(0.2, 0.8, 0.2, 1)', windowBorderRadius: 44, windowBorderRadiusStart: 44, windowBorderRadiusMiddle: 38, windowBorderRadiusEnd: 44, iconLayerRatio: 0.1, appOpenScale: 0.92, wallpaperScale: 1.05, wallpaperMoveStrength: 12, controlCenterType: 'slide', appCloseStyle: 'morph', iconBounceStrength: 0.9, iconBounceDuration: 0.3 },
    { name: 'iOS 18 (Elastic)', description: 'Playful, elastic animations with character.', duration: 0.58, tension: 0, friction: 0, bezier: 'cubic-bezier(0.3, 1.2, 0.3, 1)', windowBorderRadius: 55, windowBorderRadiusStart: 55, windowBorderRadiusMiddle: 40, windowBorderRadiusEnd: 55, iconLayerRatio: 0.05, appOpenScale: 1.0, wallpaperScale: 1.25, wallpaperMoveStrength: 20, controlCenterType: 'elastic', appCloseStyle: 'morph', iconBounceStrength: 0.6, iconBounceDuration: 0.4 },
    { name: 'ColorOS 16 (Aquamorphic)', description: 'Natural, water-like motion.', duration: 0.65, tension: 0.6, friction: 0.7, bezier: 'cubic-bezier(0.3, 0, 0, 1)', windowBorderRadius: 40, windowBorderRadiusStart: 40, windowBorderRadiusMiddle: 30, windowBorderRadiusEnd: 40, iconLayerRatio: 0.2, appOpenScale: 0.8, wallpaperScale: 1.0, wallpaperMoveStrength: 5, controlCenterType: 'zoom', appCloseStyle: 'samsung_squash', iconBounceStrength: 1.0, iconBounceDuration: 0.6 },
    { name: 'ProMotion (120Hz)', duration: 0.45, tension: 0.5, friction: 0.8, bezier: 'cubic-bezier(0.19, 1, 0.22, 1)', windowBorderRadius: 48, windowBorderRadiusStart: 48, windowBorderRadiusMiddle: 35, windowBorderRadiusEnd: 48, iconLayerRatio: 0.1, appOpenScale: 0.9, wallpaperScale: 1.0, wallpaperMoveStrength: 10, controlCenterType: 'elastic', appCloseStyle: 'morph', iconBounceStrength: 0.7, iconBounceDuration: 0.25 },
    { name: 'One UI (Fluid)', duration: 0.6, tension: 0, friction: 0, bezier: 'cubic-bezier(0.22, 1, 0.36, 1)', windowBorderRadius: 32, windowBorderRadiusStart: 32, windowBorderRadiusMiddle: 22, windowBorderRadiusEnd: 32, iconLayerRatio: 0.1, appOpenScale: 0.95, wallpaperScale: 1.0, wallpaperMoveStrength: 20, controlCenterType: 'fade', appCloseStyle: 'samsung_squash', iconBounceStrength: 1.1, iconBounceDuration: 0.4 },
    { name: 'Snappy (Linear)', duration: 0.35, tension: 0.2, friction: 1, bezier: 'cubic-bezier(0.2, 0.8, 0.2, 1)', windowBorderRadius: 40, iconLayerRatio: 0.1, appOpenScale: 1.0, wallpaperScale: 1.0, controlCenterType: 'slide', appCloseStyle: 'scale' },
    { name: 'Bouncy (Spring)', duration: 0.6, tension: 0.6, friction: 0.5, bezier: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)', windowBorderRadius: 48, iconLayerRatio: 0.1, appOpenScale: 0.5, wallpaperScale: 1.0, controlCenterType: 'elastic', appCloseStyle: 'morph' },
    { name: 'Elastic', duration: 0.7, tension: 0.7, friction: 0.4, bezier: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)', windowBorderRadius: 48, iconLayerRatio: 0.1, appOpenScale: 0.6, wallpaperScale: 1.0, controlCenterType: 'elastic', appCloseStyle: 'morph' },
    { name: 'Pixel (Spring)', duration: 0.5, tension: 0.5, friction: 0.9, bezier: 'cubic-bezier(0.4, 0, 0.2, 1)', windowBorderRadius: 55, iconLayerRatio: 0.1, appOpenScale: 0.9, wallpaperScale: 1.0, controlCenterType: 'zoom', appCloseStyle: 'fade' },
    { name: 'HyperOS (Ease)', duration: 0.55, tension: 0.3, friction: 0.8, bezier: 'cubic-bezier(0.33, 1, 0.68, 1)', windowBorderRadius: 44, iconLayerRatio: 0.1, appOpenScale: 0.9, wallpaperScale: 1.0, controlCenterType: 'slide', appCloseStyle: 'morph' },
    { name: 'Slow (Demo)', duration: 1.0, tension: 0, friction: 0, bezier: 'ease-in-out', windowBorderRadius: 48, iconLayerRatio: 0.1, appOpenScale: 0.5, wallpaperScale: 1.0, controlCenterType: 'fade', appCloseStyle: 'morph' },
    { 
        name: 'Very Light Smoothness', 
        description: 'سلاسة خفيفة جداً مع الحفاظ على حركة النظام الأصلية.', 
        duration: 0.55, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.32, 0.72, 0, 1)', 
        windowBorderRadius: 55, 
        windowBorderRadiusStart: 55, 
        windowBorderRadiusMiddle: 45, 
        windowBorderRadiusEnd: 55, 
        iconLayerRatio: 0.0, 
        appOpenScale: 1.0, 
        wallpaperScale: 1.2, 
        controlCenterType: 'elastic', 
        appCloseStyle: 'morph',
        smoothnessLevel: 30,
        processingEngine: 'light'
    },
    { 
        name: 'Medium Smoothness', 
        description: 'سلاسة متوازنة مع الحفاظ على حركة النظام الأصلية.', 
        duration: 0.55, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.32, 0.72, 0, 1)', 
        windowBorderRadius: 55, 
        windowBorderRadiusStart: 55, 
        windowBorderRadiusMiddle: 45, 
        windowBorderRadiusEnd: 55, 
        iconLayerRatio: 0.0, 
        appOpenScale: 1.0, 
        wallpaperScale: 1.2, 
        controlCenterType: 'elastic', 
        appCloseStyle: 'morph',
        smoothnessLevel: 65,
        processingEngine: 'medium'
    },
    { 
        name: 'Heavy Smoothness', 
        description: 'سلاسة ثقيلة وفخمة مع الحفاظ على حركة النظام الأصلية.', 
        duration: 0.55, 
        tension: 0, 
        friction: 0, 
        bezier: 'cubic-bezier(0.32, 0.72, 0, 1)', 
        windowBorderRadius: 55, 
        windowBorderRadiusStart: 55, 
        windowBorderRadiusMiddle: 45, 
        windowBorderRadiusEnd: 55, 
        iconLayerRatio: 0.0, 
        appOpenScale: 1.0, 
        wallpaperScale: 1.2, 
        controlCenterType: 'elastic', 
        appCloseStyle: 'morph',
        smoothnessLevel: 100,
        processingEngine: 'heavy'
    },
    { name: 'Ultimate Smoothness (AI Optimized)', description: 'أقصى درجات السلاسة البرمجية مع تحسين تتابع الإطارات.', duration: 0.55, tension: 0, springStiffness: 400, springDamping: 30, springMass: 0.8, bezier: 'cubic-bezier(0.32, 0.72, 0, 1)', windowBorderRadius: 55, windowBorderRadiusStart: 55, windowBorderRadiusMiddle: 45, windowBorderRadiusEnd: 55, iconLayerRatio: 0.0, appOpenScale: 1.0, wallpaperScale: 1.2, wallpaperMoveStrength: 15, controlCenterType: 'elastic', appCloseStyle: 'morph', iconBounceStrength: 0.5, iconBounceDuration: 0.3, smoothnessLevel: 100 },
    { 
        name: 'Spring Physics Engine', 
        description: 'محاكاة رياضية للزنبرك: سرعة فائقة في البداية مع تباطؤ ناعم جداً.', 
        duration: 0.5, 
        springStiffness: 450, 
        springDamping: 28, 
        springMass: 0.7, 
        bezier: 'cubic-bezier(0.16, 1, 0.3, 1)', 
        windowBorderRadius: 48, 
        windowBorderRadiusStart: 48,
        windowBorderRadiusMiddle: 32,
        windowBorderRadiusEnd: 48,
        iconLayerRatio: 0.2, 
        appOpenScale: 0.88, 
        wallpaperScale: 1.12, 
        wallpaperMoveStrength: 25,
        controlCenterType: 'elastic', 
        appCloseStyle: 'samsung_squash',
        iconBounceStrength: 1.2,
        iconBounceDuration: 0.4,
        smoothnessLevel: 100,
        processingEngine: 'ultra'
    },
];

export const HOME_ANIMATION_PRESETS: HomeScreenAnimationSettings[] = [
    { name: 'Spring Physics', duration: 0.45, staggerDelay: 15, bezier: 'cubic-bezier(0.16, 1, 0.3, 1)', translateY: 40, blurEnabled: false, scaleIn: 0.9 },
    { name: 'One UI 6', duration: 0.5, staggerDelay: 20, bezier: 'cubic-bezier(0.05, 0.55, 0.20, 0.95)', translateY: 50, blurEnabled: false, scaleIn: 0.86 },
    { name: 'Standard', duration: 0.5, staggerDelay: 30, bezier: 'cubic-bezier(0.34, 1.56, 0.64, 1)', translateY: 40, blurEnabled: true, scaleIn: 0.8 },
    { name: 'Bouncy', duration: 0.6, staggerDelay: 40, bezier: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', translateY: 50, blurEnabled: true, scaleIn: 0.5 },
    { name: 'Deep Parallax', duration: 0.7, staggerDelay: 50, bezier: 'cubic-bezier(0.2, 0.8, 0.2, 1)', translateY: 120, blurEnabled: true, scaleIn: 0.2 },
    { name: 'Waterfall', duration: 0.6, staggerDelay: 80, bezier: 'cubic-bezier(0.16, 1, 0.3, 1)', translateY: 60, blurEnabled: true, scaleIn: 0.9 },
    { name: 'Simple Fade', duration: 0.4, staggerDelay: 10, bezier: 'ease-out', translateY: 10, blurEnabled: false, scaleIn: 0.95 },
    { name: 'Elastic Grid', duration: 0.8, staggerDelay: 40, bezier: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)', translateY: 80, blurEnabled: false, scaleIn: 0.5 },
];

// MASSIVE Font Update
export const CLOCK_FONTS = [
    { id: 'cairo', name: 'Cairo (Default)', family: "'Cairo', sans-serif" },
    { id: 'inter', name: 'Inter (Modern)', family: "'Inter', sans-serif" },
    { id: 'playfair', name: 'Playfair (Serif)', family: "'Playfair Display', serif" },
    { id: 'anton', name: 'Anton (Impact)', family: "'Anton', sans-serif" },
    { id: 'bebas', name: 'Bebas (Tall)', family: "'Bebas Neue', sans-serif" },
    { id: 'righteous', name: 'Righteous (Tech)', family: "'Righteous', cursive" },
    { id: 'rajdhani', name: 'Rajdhani', family: "'Rajdhani', sans-serif" },
    { id: 'chakra', name: 'Chakra Petch', family: "'Chakra Petch', sans-serif" },
    { id: 'orbitron', name: 'Orbitron (SciFi)', family: "'Orbitron', sans-serif" },
    { id: 'lobster', name: 'Lobster (Cursive)', family: "'Lobster', cursive" },
    { id: 'pacifico', name: 'Pacifico (Brush)', family: "'Pacifico', cursive" },
    { id: 'greatvibes', name: 'Great Vibes', family: "'Great Vibes', cursive" },
    { id: 'gloock', name: 'Gloock (Bold Serif)', family: "'Gloock', serif" },
    { id: 'rubikglitch', name: 'Glitch', family: "'Rubik Glitch', system-ui" },
    { id: 'abril', name: 'Abril Fatface', family: "'Abril Fatface', cursive" },
    { id: 'dancing', name: 'Dancing Script', family: "'Dancing Script', cursive" },
    { id: 'oswald', name: 'Oswald', family: "'Oswald', sans-serif" },
    { id: 'raleway', name: 'Raleway', family: "'Raleway', sans-serif" },
    { id: 'merriweather', name: 'Merriweather', family: "'Merriweather', serif" },
    { id: 'nunito', name: 'Nunito', family: "'Nunito', sans-serif" },
    { id: 'ubuntu', name: 'Ubuntu', family: "'Ubuntu', sans-serif" },
    { id: 'rubik', name: 'Rubik (Rounded)', family: "'Rubik', sans-serif" },
    { id: 'montserrat', name: 'Montserrat', family: "'Montserrat', sans-serif" },
    { id: 'poppins', name: 'Poppins', family: "'Poppins', sans-serif" },
    { id: 'open_sans', name: 'Open Sans', family: "'Open Sans', sans-serif" },
    { id: 'noto_sans', name: 'Noto Sans', family: "'Noto Sans', sans-serif" },
    { id: 'quicksand', name: 'Quicksand', family: "'Quicksand', sans-serif" },
    { id: 'dosis', name: 'Dosis', family: "'Dosis', sans-serif" },
    { id: 'bungee', name: 'Bungee', family: "'Bungee', cursive" },
    { id: 'marker', name: 'Permanent Marker', family: "'Permanent Marker', cursive" },
    { id: 'indie', name: 'Indie Flower', family: "'Indie Flower', cursive" },
    { id: 'shadows', name: 'Shadows Into Light', family: "'Shadows Into Light', cursive" },
    { id: 'amatic', name: 'Amatic SC', family: "'Amatic SC', cursive" },
    { id: 'caveat', name: 'Caveat', family: "'Caveat', cursive" },
    { id: 'comfortaa', name: 'Comfortaa', family: "'Comfortaa', cursive" },
    { id: 'exo2', name: 'Exo 2', family: "'Exo 2', sans-serif" },
    { id: 'fjalla', name: 'Fjalla One', family: "'Fjalla One', sans-serif" },
    { id: 'josefin', name: 'Josefin Sans', family: "'Josefin Sans', sans-serif" },
    { id: 'kanit', name: 'Kanit', family: "'Kanit', sans-serif" },
    { id: 'maven', name: 'Maven Pro', family: "'Maven Pro', sans-serif" },
    { id: 'signika', name: 'Signika', family: "'Signika', sans-serif" },
    { id: 'varela', name: 'Varela Round', family: "'Varela Round', sans-serif" },
    { id: 'zilla', name: 'Zilla Slab', family: "'Zilla Slab', serif" },
    { id: 'pressstart', name: 'Press Start 2P', family: "'Press Start 2P', cursive" },
    { id: 'silkscreen', name: 'Silkscreen', family: "'Silkscreen', cursive" },
    { id: 'vt323', name: 'VT323 (Terminal)', family: "'VT323', monospace" },
    { id: 'russo', name: 'Russo One', family: "'Russo One', sans-serif" },
    { id: 'passion', name: 'Passion One', family: "'Passion One', cursive" },
    { id: 'creepster', name: 'Creepster', family: "'Creepster', cursive" },
    { id: 'bungeeshade', name: 'Bungee Shade', family: "'Bungee Shade', cursive" },
    { id: 'alfaslab', name: 'Alfa Slab One', family: "'Alfa Slab One', cursive" },
    { id: 'titan', name: 'Titan One', family: "'Titan One', cursive" },
    { id: 'monoton', name: 'Monoton', family: "'Monoton', cursive" },
    { id: 'vast', name: 'Vast Shadow', family: "'Vast Shadow', cursive" },
    { id: 'luckiest', name: 'Luckiest Guy', family: "'Luckiest Guy', cursive" },
    { id: 'teko', name: 'Teko', family: "'Teko', sans-serif" },
    { id: 'ibmplex', name: 'IBM Plex Mono', family: "'IBM Plex Mono', monospace" },
    { id: 'rubikiso', name: 'Rubik Iso', family: "'Rubik Iso', cursive" },
    { id: 'fredoka', name: 'Fredoka One', family: "'Fredoka One', cursive" },
    { id: 'sacramento', name: 'Sacramento', family: "'Sacramento', cursive" }
];

export const CLOCK_COLORS = [
    { id: 'white', name: 'White', value: '#ffffff' },
    { id: 'black', name: 'Black', value: '#000000' },
    { id: 'purple', name: 'Purple', value: '#a855f7' },
    { id: 'pink', name: 'Pink', value: '#ec4899' },
    { id: 'orange', name: 'Orange', value: '#f97316' },
    { id: 'teal', name: 'Teal', value: '#14b8a6' },
    { id: 'red', name: 'Red', value: '#ef4444' },
    { id: 'blue', name: 'Blue', value: '#3b82f6' },
    { id: 'green', name: 'Green', value: '#22c55e' },
    { id: 'yellow', name: 'Yellow', value: '#eab308' },
    { id: 'indigo', name: 'Indigo', value: '#6366f1' },
    { id: 'rose', name: 'Rose', value: '#f43f5e' },
    { id: 'cyan', name: 'Cyan', value: '#06b6d4' },
    { id: 'lime', name: 'Lime', value: '#84cc16' },
    { id: 'amber', name: 'Amber', value: '#f59e0b' },
    { id: 'emerald', name: 'Emerald', value: '#10b981' },
];

export const STORE_APPS: StoreItem[] = [
    {
        id: 'spotify',
        name: 'Spotify',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png',
        category: 'Entertainment',
        description: 'Music for everyone',
        url: 'https://open.spotify.com/embed/search/Phonk%20Sente%20Mais' 
    },
    {
        id: 'youtube',
        name: 'YouTube',
        icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png',
        category: 'Entertainment',
        description: 'Watch, Listen, Stream',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' 
    },
    {
        id: 'tiktok',
        name: 'Wikipedia',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Wikipedia-logo-v2.svg/2048px-Wikipedia-logo-v2.svg.png',
        category: 'Utility',
        description: 'The Free Encyclopedia',
        url: 'https://en.m.wikipedia.org' 
    },
    {
        id: 'facebook',
        name: 'News',
        icon: 'https://cdn-icons-png.flaticon.com/512/2965/2965879.png',
        category: 'Social',
        description: 'World News',
        url: 'https://www.bing.com/news' 
    },
    {
        id: 'instagram', 
        name: 'Windy',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Windy_logo_blue.png',
        category: 'Utility',
        description: 'Weather Radar',
        url: 'https://embed.windy.com/embed2.html?lat=30.044&lon=31.235&detailLat=30.044&detailLon=31.235&width=350&height=700&zoom=5&level=surface&overlay=wind&product=ecmwf&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=default&radarRange=-1'
    },
    {
        id: 'flappy',
        name: 'Flappy Bird',
        icon: 'https://cdn-icons-png.flaticon.com/512/1041/1041852.png',
        category: 'Games',
        description: 'Classic Flying Game',
        url: 'https://flappybird.org/'
    },
    {
        id: '2048',
        name: '2048',
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/2048_logo.svg/1200px-2048_logo.svg.png',
        category: 'Games',
        description: 'Join the numbers!',
        url: 'https://2048game.com/'
    },
    {
        id: 'chess',
        name: 'Chess',
        icon: 'https://cdn-icons-png.flaticon.com/512/3069/3069225.png',
        category: 'Games',
        description: 'Play Chess Online',
        url: 'https://lichess.org/tv/frame?theme=blue&bg=dark'
    }
];

export const LANGUAGES: { code: LanguageCode, name: string, flag: string }[] = [
    { code: 'ar', name: 'العربية', flag: '🇪🇬' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
    { code: 'ur', name: 'اردو', flag: '🇵🇰' },
    { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
    { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'th', name: 'ไทย', flag: '🇹🇭' }
];

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
    ar: {
        camera: 'الكاميرا', photos: 'الصور', settings: 'الإعدادات', phone: 'الهاتف', safari: 'سفاري', messages: 'الرسائل', store: 'المتجر',
        music: 'الموسيقى',
        welcome: 'مرحباً', disclaimer: 'هذه نسخة محاكاة وهمية لأغراض العرض فقط. جميع التطبيقات والبيانات داخل هذا النظام غير حقيقية.', start: 'ابدأ الآن',
        battery: 'البطارية', language: 'اللغة والمنطقة', general: 'عام', low_power: 'نمط الطافة المنخفضة', health: 'حالة البطارية', last_charge: 'آخر شحنة',
        install: 'تثبيت', open: 'فتح', installed: 'تم التثبيت'
    },
    en: {
        camera: 'Camera', photos: 'Photos', settings: 'Settings', phone: 'Phone', safari: 'Safari', messages: 'Messages', store: 'App Store',
        music: 'Music',
        welcome: 'Hello', disclaimer: 'This is a simulation for demonstration purposes only. All apps and data within this system are simulated.', start: 'Get Started',
        battery: 'Battery', language: 'Language & Region', general: 'General', low_power: 'Low Power Mode', health: 'Battery Health', last_charge: 'Last Charge',
        install: 'Get', open: 'Open', installed: 'Installed'
    },
    fr: {
        camera: 'Appareil photo', photos: 'Photos', settings: 'Réglages', phone: 'Téléphone', safari: 'Safari', messages: 'Messages', store: 'App Store',
        music: 'Musique',
        welcome: 'Bonjour', disclaimer: 'Ceci est une simulation à des fins de démonstration. Toutes les applications et données sont simulées.', start: 'Commencer',
        battery: 'Batterie', language: 'Langue et région', general: 'Général', low_power: 'Mode économie d\'énergie', health: 'État de la batterie', last_charge: 'Dernière charge',
        install: 'Obtenir', open: 'Ouvrir', installed: 'Installé'
    },
    es: { camera: 'Cámara', photos: 'Fotos', settings: 'Ajustes', phone: 'Teléfono', safari: 'Safari', messages: 'Mensajes', store: 'App Store', music: 'Música', welcome: 'Hola', disclaimer: 'Esta es una simulación.', start: 'Empezar', battery: 'Batería', language: 'Idioma y región', general: 'General', low_power: 'Ahorrar batería', health: 'Salud de batería', last_charge: 'Última carga', install: 'Obtener', open: 'Abrir', installed: 'Instalado' },
    de: { camera: 'Kamera', photos: 'Fotos', settings: 'Einstellungen', phone: 'Telefon', safari: 'Safari', messages: 'Nachrichten', store: 'App Store', music: 'Musik', welcome: 'Hallo', disclaimer: 'Dies ist eine Simulation.', start: 'Starten', battery: 'Batterie', language: 'Sprache & Region', general: 'Allgemein', low_power: 'Stromsparmodus', health: 'Batteriezustand', last_charge: 'Letzte Ladung', install: 'Laden', open: 'Öffnen', installed: 'Installiert' },
    it: { camera: 'Fotocamera', photos: 'Foto', settings: 'Impostazioni', phone: 'Telefono', safari: 'Safari', messages: 'Messaggi', store: 'App Store', music: 'Musica', welcome: 'Ciao', disclaimer: 'Questa è una simulazione.', start: 'Inizia', battery: 'Batteria', language: 'Lingua e zona', general: 'Generali', low_power: 'Risparmio energetico', health: 'Stato batteria', last_charge: 'Ultima carica', install: 'Ottieni', open: 'Apri', installed: 'Installato' },
    pt: { camera: 'Câmera', photos: 'Fotos', settings: 'Ajustes', phone: 'Telefone', safari: 'Safari', messages: 'Mensagens', store: 'App Store', music: 'Música', welcome: 'Olá', disclaimer: 'Simulação.', start: 'Começar', battery: 'Bateria', language: 'Idioma', general: 'Geral', low_power: 'Pouca Energia', health: 'Saúde', last_charge: 'Última carga', install: 'Obter', open: 'Abrir', installed: 'Instalado' },
    ru: { camera: 'Камера', photos: 'Фото', settings: 'Настройки', phone: 'Телефон', safari: 'Safari', messages: 'Сообщения', store: 'App Store', music: 'Музыка', welcome: 'Привет', disclaimer: 'Это симуляция.', start: 'Начать', battery: 'Аккумулятор', language: 'Язык и регион', general: 'Основные', low_power: 'Режим энергосбережения', health: 'Состояние аккумулятора', last_charge: 'Последняя зарядка', install: 'Загрузить', open: 'Открыть', installed: 'Установлено' },
    tr: { camera: 'Kamera', photos: 'Fotoğraflar', settings: 'Ayarlar', phone: 'Telefon', safari: 'Safari', messages: 'Mesajlar', store: 'App Store', music: 'Müzik', welcome: 'Merhaba', disclaimer: 'Bu bir simülasyondur.', start: 'Başla', battery: 'Pil', language: 'Dil ve Bölge', general: 'Genel', low_power: 'Düşük Güç Modu', health: 'Pil Sağlığı', last_charge: 'Son Şarj', install: 'İndir', open: 'Aç', installed: 'Yüklendi' },
    zh: { camera: '相机', photos: '照片', settings: '设置', phone: '电话', safari: 'Safari', messages: '信息', store: 'App Store', music: '音乐', welcome: '你好', disclaimer: '这是一个模拟。', start: '开始', battery: '电池', language: '语言与地区', general: '通用', low_power: '低电量模式', health: '电池健康', last_charge: '上次充电', install: '获取', open: '打开', installed: '已安装' },
    ja: { camera: 'カメラ', photos: '写真', settings: '設定', phone: '電話', safari: 'Safari', messages: 'メッセージ', store: 'App Store', music: '音楽', welcome: 'こんにちは', disclaimer: 'これはシミュレーションです。', start: '開始', battery: 'バッテリー', language: '言語と地域', general: '一般', low_power: '低電力モード', health: 'バッテリーの状態', last_charge: '最後の充電', install: '入手', open: '開く', installed: 'インストール済み' },
    ko: { camera: '카메라', photos: '사진', settings: '설정', phone: '전화', safari: 'Safari', messages: '메시지', store: 'App Store', music: '음악', welcome: '안녕하세요', disclaimer: '이것은 시뮬레이션입니다.', start: '시작', battery: '배터리', language: '언어 및 지역', general: '일반', low_power: '저전력 모드', health: '배터리 성능 상태', last_charge: '마지막 충전', install: '받기', open: '열기', installed: '설치됨' },
    hi: { camera: 'कैमरा', photos: 'तस्वीरें', settings: 'सेटिंग्स', phone: 'फ़ोन', safari: 'सफ़ारी', messages: 'संदेश', store: 'App Store', music: 'संगीत', welcome: 'नमस्ते', disclaimer: 'यह एक सिमुलेशन है।', start: 'शुरू करें', battery: 'बैटरी', language: 'भाषा और क्षेत्र', general: 'सामान्य', low_power: 'लो पावर मोड', health: 'बैटरी स्वास्थ्य', last_charge: 'अंतिम चार्ज', install: 'प्राप्त करें', open: 'खोलें', installed: 'इंस्टॉल किया गया' },
    bn: { camera: 'कैमरा', photos: 'छबि', settings: 'सेटिंस', phone: 'फोन', safari: 'साफारि', messages: 'बार्ता', store: 'App Store', music: 'गान', welcome: 'ह्यालो', disclaimer: 'एटा एकटा सिमुलेशन।', start: 'शुरु करुन', battery: 'ब्याटारि', language: 'भाषा एवं अंचल', general: 'साधारण', low_power: 'लो पाओयार मोड', health: 'ब्याटारि स्वास्थ्य', last_charge: 'शेष चार्ज', install: 'पाओया', open: 'खुलुन', installed: 'इन्स्टल करा' },
    ur: { camera: 'کیمرہ', photos: 'تصاویر', settings: 'ترتیبات', phone: 'فون', safari: 'سفاری', messages: 'پیغامات', store: 'App Store', music: 'موسیقی', welcome: 'خوش آمدید', disclaimer: 'یہ ایک نقالی ہے۔', start: 'شروع کریں', battery: 'بیٹری', language: 'زبان اور علاقہ', general: 'عام', low_power: 'کم پاور موڈ', health: 'بیٹری کی صحت', last_charge: 'آخری چارج', install: 'حاصل کریں', open: 'کھولیں', installed: 'انسٹال ہوا' },
    fa: { camera: 'دوربین', photos: 'عکس‌ها', settings: 'تنظیمات', phone: 'تلفن', safari: 'سافاری', messages: 'پیام‌ها', store: 'App Store', music: 'موسیقی', welcome: 'سلام', disclaimer: 'این یک شبیه‌سازی است.', start: 'شروع', battery: 'باتری', language: 'زبان و منطقه', general: 'عمومی', low_power: 'حالت کم مصرف', health: 'سلامت باتری', last_charge: 'آخرین شارژ', install: 'دریافت', open: 'باز کردن', installed: 'نصب شده' },
    id: { camera: 'Kamera', photos: 'Foto', settings: 'Pengaturan', phone: 'Telepon', safari: 'Safari', messages: 'Pesan', store: 'App Store', music: 'Musik', welcome: 'Halo', disclaimer: 'Ini adalah simulasi.', start: 'Mulai', battery: 'Baterai', language: 'Bahasa & Wilayah', general: 'Umum', low_power: 'Mode Daya Rendah', health: 'Kesehatan Baterai', last_charge: 'Terakhir Diisi', install: 'Dapatkan', open: 'Buka', installed: 'Terinstal' },
    ms: { camera: 'Kamera', photos: 'Foto', settings: 'Tetapan', phone: 'Telefon', safari: 'Safari', messages: 'Mesej', store: 'App Store', music: 'Muzik', welcome: 'Helo', disclaimer: 'Ini adalah simulasi.', start: 'Mula', battery: 'Bateri', language: 'Bahasa & Wilayah', general: 'Umum', low_power: 'Mod Kuasa Rendah', health: 'Kesihatan Bateri', last_charge: 'Caj Terakhir', install: 'Dapatkan', open: 'Buka', installed: 'Dipasang' },
    vi: { camera: 'Máy ảnh', photos: 'Ảnh', settings: 'Cài đặt', phone: 'Điện thoại', safari: 'Safari', messages: 'Tin nhắn', store: 'App Store', music: 'Nhạc', welcome: 'Xin chào', disclaimer: 'Đây là mô phỏng.', start: 'Bắt đầu', battery: 'Pin', language: 'Ngôn ngữ & Khu vực', general: 'Chung', low_power: 'Chế độ Nguồn điện thấp', health: 'Tình trạng pin', last_charge: 'Lần sạc cuối', install: 'Nhận', open: 'Mở', installed: 'Đã cài đặt' },
    th: { camera: 'กล้อง', photos: 'รูปภาพ', settings: 'การตั้งค่า', phone: 'โทรศัพท์', safari: 'Safari', messages: 'ข้อความ', store: 'App Store', music: 'เพลง', welcome: 'สวัสดี', disclaimer: 'นี่คือการจำลอง', start: 'เริ่ม', battery: 'แบตเตอรี่', language: 'ภาษาและภูมิภาค', general: 'ทั่วไป', low_power: 'โหมดพลังงานต่ำ', health: 'สุขภาพแบตเตอรี่', last_charge: 'ชาร์จครั้งล่าสุด', install: 'รับ', open: 'เปิด', installed: 'ติดตั้งแล้ว' }
};

export const MUSIC_TRACKS: Song[] = [
    {
        id: '1',
        title: 'Midnight City',
        artist: 'M83',
        cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '4:03'
    },
    {
        id: '2',
        title: 'Starboy',
        artist: 'The Weeknd',
        cover: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: '3:50'
    },
    {
        id: '3',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        duration: '3:20'
    },
    {
        id: '4',
        title: 'Levitating',
        artist: 'Dua Lipa',
        cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration: '3:23'
    },
    {
        id: '5',
        title: 'Peaches',
        artist: 'Justin Bieber',
        cover: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=400',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        duration: '3:18'
    }
];
