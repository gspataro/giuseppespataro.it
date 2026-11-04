import sound from "./sound";

import hoverSoundFile from "../audio/hover.flac";

const ui = {
    isTouch: true,
    clickableTargets: ['a', 'button', 'label'],
    uiChangeEvent: new CustomEvent('ui-change'),
    targetIsClickable: function (target) {
        return target.closest(this.clickableTargets.join(',')) !== null;
    },
    getClickableTarget: function (target) {
        return target.closest(this.clickableTargets.join(','));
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

        const target = ui.getClickableTarget(e.target);

        if (target.dataset.soundPlayed) {
            return;
        }

        hoverSound.play();
        target.dataset.soundPlayed = true;
    });

    document.addEventListener('mouseout', function (e) {
        if (!ui.targetIsClickable(e.target)) {
            return;
        }

        const target = ui.getClickableTarget(e.target);

        if (!target.contains(e.relatedTarget)) {
            delete target.dataset.soundPlayed;
        }
    });
});

export default ui;
