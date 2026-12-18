import ui from './ui';

const cursor = {
    element: document.createElement('div'),
    init: function () {
        this.element.style.display = 'none';
        this.element.classList.add('cursor');

        document.body.append(this.element);
    },
    hide: function () {
        this.element.style.display = 'none';
    },
    show: function () {
        this.element.style.display = 'block';
    },
    updatePosition: function (x, y) {
        this.element.style.top = y + 'px';
        this.element.style.left = x + 'px';
    },
    hoverState: function (value) {
        if (value === true) {
            this.element.classList.add('hover');
            return;
        }

        this.element.classList.remove('hover');
    },
    clickState: function (value) {
        if (value === true) {
            this.element.classList.add('click');
            return;
        }

        this.element.classList.remove('click');
    }
};

cursor.init();

document.addEventListener('ui-change', function () {
    if (ui.isTouch) {
        cursor.hide();
    }
});

document.addEventListener('pointermove', function (e) {
    if (ui.isTouch) {
        return;
    }

    const xpos = e.clientX - (cursor.element.clientWidth / 2);
    const ypos = e.clientY - (cursor.element.clientHeight / 2);

    cursor.show();
    cursor.updatePosition(xpos, ypos);
});

document.addEventListener('mouseover', function (e) {
    if (ui.isTouch) {
        return;
    }

    if (!ui.targetIsClickable(e.target)) {
        return;
    }

    cursor.hoverState(true);
});

document.addEventListener('mouseout', function (e) {
    if (ui.isTouch) {
        return;
    }

    if (!ui.targetIsClickable(e.target)) {
        return;
    }

    cursor.hoverState(false);
});

document.addEventListener('mousedown', function () {
    if (ui.isTouch) {
        return;
    }

    cursor.clickState(true);
});

document.addEventListener('mouseup', function () {
    if (ui.isTouch) {
        return;
    }

    cursor.clickState(false);
});
