

class SoundManager {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.enabled = true;
        this.volume = 0.5;
        this.init();
    }

    init() {
        
        if (typeof window !== 'undefined') {
            const initAudio = () => {
                if (!this.audioContext) {
                    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                }
                document.removeEventListener('click', initAudio);
                document.removeEventListener('touchstart', initAudio);
            };
            document.addEventListener('click', initAudio);
            document.addEventListener('touchstart', initAudio);
        }
    }

    
    playTone(frequency, duration = 200, type = 'sine') {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration / 1000);
    }

    
    playSuccess() {
        if (!this.enabled || !this.audioContext) return;

        const notes = [523.25, 659.25, 783.99]; 
        notes.forEach((freq, index) => {
            setTimeout(() => {
                this.playTone(freq, 150, 'sine');
            }, index * 100);
        });

        
        this.vibrate([50, 50, 50]);
    }

    
    playCheerUp() {
        if (!this.enabled || !this.audioContext) return;

        const melody = [
            { freq: 523.25, duration: 100 }, 
            { freq: 587.33, duration: 100 }, 
            { freq: 659.25, duration: 100 }, 
            { freq: 783.99, duration: 200 }, 
            { freq: 880.00, duration: 300 }, 
        ];

        let time = 0;
        melody.forEach(note => {
            setTimeout(() => {
                this.playTone(note.freq, note.duration, 'sine');
            }, time);
            time += note.duration;
        });

        
        this.vibrate([100, 50, 100, 50, 200]);
    }

    playError() {
        if (!this.enabled || !this.audioContext) return;

        this.playTone(200, 300, 'sawtooth');
        this.vibrate([100]);
    }

   
    playClick() {
        if (!this.enabled || !this.audioContext) return;

        this.playTone(800, 50, 'square');
        this.vibrate([10]);
    }

    playLevelComplete() {
        if (!this.enabled || !this.audioContext) return;

        const victory = [
            { freq: 523.25, duration: 150 },
            { freq: 659.25, duration: 150 }, 
            { freq: 783.99, duration: 150 }, 
            { freq: 1046.50, duration: 400 }, 
        ];

        let time = 0;
        victory.forEach(note => {
            setTimeout(() => {
                this.playTone(note.freq, note.duration, 'triangle');
            }, time);
            time += note.duration + 50;
        });

        
        this.vibrate([100, 50, 100, 50, 100, 50, 200]);
    }

    
    playStarCollect() {
        if (!this.enabled || !this.audioContext) return;

        const sparkle = [
            { freq: 1046.50, duration: 80 }, 
            { freq: 1318.51, duration: 80 }, 
            { freq: 1568.00, duration: 120 },
        ];

        let time = 0;
        sparkle.forEach(note => {
            setTimeout(() => {
                this.playTone(note.freq, note.duration, 'sine');
            }, time);
            time += note.duration * 0.5;
        });

        this.vibrate([30]);
    }

    
    vibrate(pattern) {
        if (navigator.vibrate) {
            navigator.vibrate(pattern);
        }
    }

   
    toggleSound() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    
    setVolume(vol) {
        this.volume = Math.max(0, Math.min(1, vol));
    }
}


export const soundManager = new SoundManager();


export const playSuccess = () => soundManager.playSuccess();
export const playCheerUp = () => soundManager.playCheerUp();
export const playError = () => soundManager.playError();
export const playClick = () => soundManager.playClick();
export const playLevelComplete = () => soundManager.playLevelComplete();
export const playStarCollect = () => soundManager.playStarCollect();
export const vibrate = (pattern) => soundManager.vibrate(pattern);
export const toggleSound = () => soundManager.toggleSound();
export const setVolume = (vol) => soundManager.setVolume(vol);
