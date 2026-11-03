import ui from './ui';

const customCursor = document.createElement('div');
customCursor.style.display = 'none';
customCursor.classList.add('cursor');
document.body.append(customCursor);

document.addEventListener('ui-change', function () {
    if (ui.isTouch) {
        customCursor.style.display = 'none';
    }
});

document.addEventListener('pointermove', function (e) {
    if (ui.isTouch) {
        return;
    }

    const xpos = e.clientX - (customCursor.clientWidth / 2);
    const ypos = e.clientY - (customCursor.clientHeight / 2);

    customCursor.style.display = 'block';

    customCursor.style.top = ypos + 'px';
    customCursor.style.left = xpos + 'px';
});

document.addEventListener('mouseover', function (e) {
    if (ui.isTouch) {
        return;
    }

    if (!ui.targetIsClickable(e.target)) {
        return;
    }

    customCursor.classList.add('hover');
});

document.addEventListener('mouseout', function (e) {
    if (ui.isTouch) {
        return;
    }

    if (!ui.targetIsClickable(e.target)) {
        return;
    }

    customCursor.classList.remove('hover');
});

document.addEventListener('mousedown', function () {
    if (ui.isTouch) {
        return;
    }

    customCursor.classList.add('click');
});

document.addEventListener('mouseup', function () {
    if (ui.isTouch) {
        return;
    }

    customCursor.classList.remove('click');
});
