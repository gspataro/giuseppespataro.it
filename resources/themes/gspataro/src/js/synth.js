import sound from './sound';

const semitonesFromC = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11};
const accidentsSemitones = {"#": 1, "b": -1};
const pattern = /^([A-Ga-g])([#♯b♭]*)(-?\d+)$/;

const synth = {
    initialized: false,
    waveForm: null,
    oscillators: [],
    diapason: 440,
    init: function () {
        const waveSine = new Float32Array([0, 0, 0, 0, 0, 0, 0, 0]);
        const waveCosine = new Float32Array([0, 0.5, 0, 0.25, 0, 0.125, 0, 0.0625]);
        this.waveForm = sound.context.createPeriodicWave(waveSine, waveCosine);

        this.initialized = true;
    },
    playTone: function (frequency) {
        if (!this.initialized) {
            return null;
        }

        const oscillator = sound.context.createOscillator();
        oscillator.connect(sound.gainNode);

        oscillator.setPeriodicWave(this.waveForm);
        oscillator.frequency.value = frequency;
        oscillator.start();

        return oscillator;
    },
    getFrequency: function (note) {
        const match = pattern.exec(note.trim());

        if (!match) {
            return;
        }

        const [, name, accidents, octaveNumber] = match;

        let semitones = semitonesFromC[name.toUpperCase()];

        for (const accident of accidents) {
            semitones += accidentsSemitones[accident];
        }

        const octave = parseInt(octaveNumber, 10);

        const midi = 12 * (octave + 1) + semitones;

        return this.diapason * Math.pow(2, (midi - 69) / 12);
    },
    playNote: function (note) {
        if (!this.initialized) {
            return null;
        }

        return this.playTone(this.getFrequency(note));
    }
}

document.addEventListener('sound-init', () => {
    synth.init();
});

export default synth;
