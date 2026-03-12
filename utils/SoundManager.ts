
// Sound Assets
const SOUNDS = {
    tap: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784654/ui_tap_variant_01_m4q7e4.mp3', // Generic Click
    keyboard: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784654/ui_tap_variant_01_m4q7e4.mp3', // Key Press (Using tap for now, usually slightly different)
    lock: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784695/lock_sfx_z7k4l1.mp3', // Lock Sound
    unlock: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784695/unlock_sfx_x9j2k3.mp3', // Unlock (Subtle)
    open: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784720/whoosh_open_v2_f8j3k1.mp3', // App Open Swoosh
    close: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784720/whoosh_close_v2_h2k4l9.mp3', // App Close Swoosh
    success: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784750/success_chime_b4n2m1.mp3', // FaceID/Passcode Success
    toggle: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784654/ui_tap_variant_01_m4q7e4.mp3', // Toggle Switch
    dtmf: 'https://res.cloudinary.com/dhlxcif1m/video/upload/v1767784780/dtmf_1_j2k4l5.mp3' // Phone Dial
};

// Preload cache
const audioCache: Record<string, HTMLAudioElement> = {};

export type SoundType = keyof typeof SOUNDS;

export const playSound = (type: SoundType) => {
    try {
        if (!audioCache[type]) {
            audioCache[type] = new Audio(SOUNDS[type]);
            audioCache[type].volume = 0.5; // Default volume
        }

        const audio = audioCache[type];
        
        // Custom volumes
        if (type === 'lock' || type === 'unlock') audio.volume = 0.6;
        if (type === 'open' || type === 'close') audio.volume = 0.2; // Subtle swoosh
        if (type === 'keyboard') audio.volume = 0.4;

        // Reset and play
        audio.currentTime = 0;
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Autoplay was prevented. This is expected if user hasn't interacted yet.
                // We silently ignore to prevent console spam.
            });
        }
    } catch (e) {
        console.warn("Sound play failed", e);
    }
};
