const sound = {
    context: new AudioContext(),
    gainNode: null,
    maxGain: 1,
    muted: false,
    init: function () {
        this.gainNode = this.context.createGain();

        this.gainNode.connect(this.context.destination);

        this.gainNode.gain.value = this.maxGain;
        this.gainNode.gain.setValueAtTime(0, this.context.currentTime);
        this.gainNode.gain.linearRampToValueAtTime(0.2, this.context.currentTime + 0.5);
    },
    mute: function () {
        this.context.suspend();
    },
    unmute: function () {
        this.context.resume();
    },
    toggle: function () {
        this.context.state === 'suspended' ? this.unmute() : this.mute();
    }
};

sound.init();


export default sound;
