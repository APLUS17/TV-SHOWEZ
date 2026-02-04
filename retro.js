// Retro TV SHOWEZ Interface

class RetroPlayer {
    constructor() {
        this.crtScreen = document.querySelector('.crt-screen');
        this.albumArt = document.getElementById('albumArt');
        this.channelNumDisplay = document.getElementById('channelNumOS'); // On-screen channel
        this.channelKnob = document.getElementById('channelKnob');
        this.channelUp = document.getElementById('channelUp');
        this.channelDown = document.getElementById('channelDown');
        this.bgImage = document.querySelector('.bg-video');


        this.channels = [
            'album_rage.png',
            'album_barnburner.png',
            'album_cutthescene.png',
            'album_fiesta.png',
            'album_singles.png',
            'album_starstruck.png',
            'album_supernova.png'
        ];

        this.backgrounds = [
            '0F1954C9-B9E2-4049-A000-727D96217576-633-000000284D96BA48.GIF', // Spaceman
            'DefJAm.gif', // Def Jam logo
            '72A6E8FA-C4AE-4784-A103-1D3814CFFA12-633-000000296D8C702F.GIF', // Keep this one
            'matrix_gif.gif', // Matrix rain
            '4847FB56-DCEC-43D3-9300-086BF32D32EC-948-000000455936852F.GIF', // User's GIF
            'anime_gif.gif' // Anime
        ];

        this.currentChannel = 0;
        this.currentBg = 0;
        this.isSwitching = false;
        this.knobRotation = 0;

        this.init();
    }

    init() {
        // Channel knob and arrow controls
        if (this.channelUp) {
            this.channelUp.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent PiP toggle
                this.rotateKnob(30);
                this.changeChannel(1);
            });
        }
        if (this.channelDown) {
            this.channelDown.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent PiP toggle
                this.rotateKnob(-30);
                this.changeChannel(-1);
            });
        }
        if (this.channelKnob) {
            this.channelKnob.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent PiP toggle
                this.rotateKnob(30);
                this.changeChannel(1);
            });
        }

        // Picture-in-Picture mode - click TV frame to toggle
        const tvFrame = document.querySelector('.crt-frame');
        const tvMonitor = document.querySelector('.crt-monitor');
        if (tvFrame && tvMonitor) {
            tvFrame.addEventListener('click', () => {
                tvMonitor.classList.toggle('pip-mode');
                playButtonSound(300, 80);
            });
        }

        // Auto channel change
        this.autoInterval = setInterval(() => this.changeChannel(1), 8000);

        // Background rotation every 30 seconds
        this.bgInterval = setInterval(() => this.rotateBackground(), 30000);

        // Startup sound
        this.playStartupSound();

        // CRT warmup effect
        this.crtWarmup();
    }

    rotateKnob(degrees) {
        if (!this.channelKnob) return;
        this.knobRotation += degrees;
        this.channelKnob.style.transform = `rotate(${this.knobRotation}deg)`;
    }

    rotateBackground() {
        if (!this.bgImage) return;

        // Fade out
        this.bgImage.style.transition = 'opacity 1s ease';
        this.bgImage.style.opacity = '0';

        setTimeout(() => {
            // Change background
            this.currentBg = (this.currentBg + 1) % this.backgrounds.length;
            this.bgImage.src = this.backgrounds[this.currentBg];

            // Fade in
            setTimeout(() => {
                this.bgImage.style.opacity = '1';
            }, 50);
        }, 1000);
    }

    changeChannel(direction) {
        if (this.isSwitching) return;
        this.isSwitching = true;

        // Trigger Static & Pinch Effect via CSS class
        this.crtScreen.classList.add('switching');

        // Play click sound
        playButtonSound(400, 100);

        setTimeout(() => {
            // Update Data
            this.currentChannel = (this.currentChannel + direction + this.channels.length) % this.channels.length;
            const newImg = this.channels[this.currentChannel];

            // Update Display
            if (this.albumArt) this.albumArt.src = newImg;
            if (this.channelNumDisplay) {
                const num = (this.currentChannel + 1).toString().padStart(2, '0');
                this.channelNumDisplay.textContent = num;
            }

            // End Effect after animation duration
            setTimeout(() => {
                this.crtScreen.classList.remove('switching');
                this.isSwitching = false;
            }, 300);
        }, 200);
    }


    playStartupSound() {
        const context = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = context.createOscillator();
        const gainNode = context.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(context.destination);

        oscillator.frequency.value = 100;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0, context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, context.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);

        oscillator.start(context.currentTime);
        oscillator.stop(context.currentTime + 0.5);
    }

    crtWarmup() {
        const screen = document.querySelector('.screen-content');
        screen.style.filter = 'brightness(0) contrast(0)';
        screen.style.transform = 'scaleY(0.01)';

        setTimeout(() => {
            screen.style.transition = 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
            screen.style.filter = 'brightness(1) contrast(1)';
            screen.style.transform = 'scaleY(1)';
        }, 100);
    }

    glitchEffect() {
        const screen = document.querySelector('.crt-screen');
        screen.style.filter = 'hue-rotate(180deg) saturate(3)';

        setTimeout(() => {
            screen.style.filter = 'none';
        }, 50);

        setTimeout(() => {
            screen.style.filter = 'hue-rotate(90deg) saturate(2)';
        }, 100);

        setTimeout(() => {
            screen.style.filter = 'none';
        }, 150);
    }
}

// Scanline animation

class ScanlineEffect {
    constructor() {
        this.scanline = document.createElement('div');
        this.scanline.className = 'scanline-beam';
        this.scanline.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(
                to bottom,
                transparent,
                rgba(255, 255, 255, 0.3),
                transparent
            );
            pointer-events: none;
            animation: scanlineMove 6s linear infinite;
            z-index: 10000;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes scanlineMove {
                0% { transform: translateY(-100vh); }
                100% { transform: translateY(100vh); }
            }
        `;
        document.head.appendChild(style);
        document.querySelector('.screen-content').appendChild(this.scanline);
    }
}

// Pixel drift effect
class PixelDrift {

    constructor() {
        this.pattern = document.querySelector('.pixel-pattern');
        this.drift();
    }

    drift() {
        setInterval(() => {
            const x = Math.random() * 2 - 1;
            const y = Math.random() * 2 - 1;
            this.pattern.style.transform = `translate(${x}px, ${y}px)`;
        }, 100);
    }
}

// Screen flicker
class ScreenFlicker {
    constructor() {
        setInterval(() => {
            if (Math.random() > 0.95) {
                const screen = document.querySelector('.screen-content');
                screen.style.opacity = '0.7';
                setTimeout(() => {
                    screen.style.opacity = '1';
                }, 50);
            }
        }, 200);
    }
}

// RGB split effect on hover
document.querySelectorAll('.menu-option, .control-btn, .menu-btn').forEach(el => {
    el.addEventListener('mouseenter', function () {
        this.style.textShadow = `
            2px 0 0 rgba(255, 0, 0, 0.8),
            -2px 0 0 rgba(0, 255, 255, 0.8)
        `;
    });

    el.addEventListener('mouseleave', function () {
        this.style.textShadow = 'none';
    });
});

// Audio context for button sounds
function playButtonSound(frequency = 800, duration = 50) {
    try {
        const context = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = context.createOscillator();
        const gainNode = context.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(context.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'square';

        gainNode.gain.setValueAtTime(0.1, context.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + duration / 1000);

        oscillator.start(context.currentTime);
        oscillator.stop(context.currentTime + duration / 1000);
    } catch (e) {
        console.log('Audio context failed:', e);
    }
}

// Add button sounds
document.querySelectorAll('button, .menu-option').forEach(btn => {
    btn.addEventListener('click', () => playButtonSound());
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        document.getElementById('playBtn').click();
    }
});

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    // Wait a brief moment for assets to load
    setTimeout(() => {
        new RetroPlayer();
        new ScanlineEffect();
        new PixelDrift();
        new ScreenFlicker();


        console.log('%c🎮 TV SHOWEZ SYSTEM ONLINE 🎮', 'color: #ff0d0d; font-size: 20px; font-family: monospace; background: #000; padding: 10px;');
    }, 100);
});

// Prevent right-click for that arcade feel (optional)
// document.addEventListener('contextmenu', e => e.preventDefault());

// Easter egg: Konami code
let konamiCode = [];
const konamiPattern = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiPattern.join(',')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        console.log('🌈 KONAMI CODE ACTIVATED! 🌈');
        playButtonSound(1000, 200);
    }
});
