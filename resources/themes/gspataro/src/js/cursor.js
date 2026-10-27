const customCursor = document.createElement('div');
customCursor.style.display = 'none';
customCursor.classList.add('cursor');
document.body.append(customCursor);

let isTouch = false;

const clickableTargets = ['a', 'button', 'label'];

function targetIsClickable(target) {
    return target.closest(clickableTargets.join(',')) !== null;
}

document.addEventListener('touchstart', function (e) {
    isTouch = true;

    customCursor.style.display = 'none';
}, {
    passive: true
});

document.addEventListener('mousemove', function (e) {
    isTouch = false;
});

document.addEventListener('pointermove', function (e) {
    if (isTouch) {
        return;
    }

    const xpos = e.clientX - (customCursor.clientWidth / 2);
    const ypos = e.clientY - (customCursor.clientHeight / 2);

    customCursor.style.display = 'block';

    customCursor.style.top = ypos + 'px';
    customCursor.style.left = xpos + 'px';
});

document.addEventListener('mouseover', function (e) {
    if (isTouch) {
        return;
    }

    if (!targetIsClickable(e.target)) {
        return;
    }

    customCursor.classList.add('hover');
});

document.addEventListener('mouseout', function (e) {
    if (isTouch) {
        return;
    }

    if (!targetIsClickable(e.target)) {
        return;
    }

    customCursor.classList.remove('hover');
});

document.addEventListener('mousedown', function () {
    if (isTouch) {
        return;
    }

    customCursor.classList.add('click');
});

document.addEventListener('mouseup', function () {
    if (isTouch) {
        return;
    }

    customCursor.classList.remove('click');
});
