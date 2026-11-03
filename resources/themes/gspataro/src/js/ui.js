import sound from "./sound";

import hoverSoundFile from "../audio/hover.flac";

const ui = {
    isTouch: true,
    clickableTargets: ['a', 'button', 'label'],
    uiChangeEvent: new CustomEvent('ui-change'),
    targetIsClickable: function (target) {
        return target.closest(this.clickableTargets.join(',')) !== null;
    }
};

document.addEventListener('touchstart', function () {
    ui.isTouch = true;
    document.dispatchEvent(ui.uiChangeEvent);
}, {
    passive: true
});

document.addEventListener('mousemove', function () {
    ui.isTouch = false;
    document.dispatchEvent(ui.uiChangeEvent);
});

document.addEventListener('sound-init', async () => {
    const hoverSound = await sound.audioFromUrl(hoverSoundFile);
    hoverSound.setVolume(0.1);

    document.addEventListener('mouseover', function (e) {
        if (ui.isTouch) {
            return;
        }

        if (!ui.targetIsClickable(e.target)) {
            return;
        }

        /**
         * @todo Fix multi-sound on some elements (buttons, SVGs etc.)
         */

        hoverSound.play();
    });
});

export default ui;
