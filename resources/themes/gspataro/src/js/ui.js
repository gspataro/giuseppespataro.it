const ui = {
    isTouch: false,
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

export default ui;
