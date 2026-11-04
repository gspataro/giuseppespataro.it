/** @todo Add a cookie to remember user sound preferences */
import ui from "./ui";

const preferences = {
    getMuted: () => localStorage.getItem('sound-muted') ?? false,
    setMuted: (value) => localStorage.setItem('sound-muted', value)
};

const sound = {
    context: null,
    gainNode: null,
    maxGain: 1,
    muted: false,
    init: function () {
        this.context = new AudioContext();
        this.gainNode = this.context.createGain();

        this.gainNode.connect(this.context.destination);

        this.gainNode.gain.value = this.maxGain;
        this.gainNode.gain.setValueAtTime(0, this.context.currentTime);
        this.gainNode.gain.linearRampToValueAtTime(0.2, this.context.currentTime + 0.5);

        const soundInitEvent = new CustomEvent('sound-init', {
            detail: this.context
        });

        document.dispatchEvent(soundInitEvent);
    },
    mute: function () {
        this.context.suspend();
        preferences.setMuted(true);
    },
    unmute: function () {
        this.context.resume();
        preferences.setMuted(false);
    },
    toggle: function () {
        if (!this.context) {
            this.init();
        }

        this.context.state === 'suspended' ? this.unmute() : this.mute();
    },
    audioFromUrl: async function (audioUrl) {
        const response = await fetch(audioUrl);
        const audioBuffer = await response.arrayBuffer();

        return {
            buffer: await sound.context.decodeAudioData(audioBuffer),
            volume: 1,
            source: null,
            setVolume: function (value) {
                this.volume = Math.max(0, Math.min(1, value));
            },
            play: function () {
                const source = sound.context.createBufferSource();
                const sourceGain = sound.context.createGain();

                source.buffer = this.buffer;
                sourceGain.gain.value = this.volume;

                source.connect(sourceGain);
                sourceGain.connect(sound.context.destination);

                source.start(0);
                this.source = source;
            },
            stop: function () {
                this.source?.stop();
                this.source = null;
            }
        };
    }
};

document.addEventListener('click', () => {
    if (!sound.context && !ui.isTouch && preferences.getMuted() === 'false') {
        sound.init();
    }
});

export default sound;
