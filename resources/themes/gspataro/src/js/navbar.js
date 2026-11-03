import {animate} from "motion";
import sound from "./sound";

const navbar = document.getElementById('navbar');
const navbarHamburgerIcon = document.getElementById('navbar-hamburger-icon');
const soundIcon = document.getElementById('sound-icon');

document.addEventListener('sound-init', () => {
    delete soundIcon.dataset.muted;
});

soundIcon.addEventListener('click', () => {
    if (!sound.context) {
        return;
    }

    if ('muted' in soundIcon.dataset) {
        delete soundIcon.dataset.muted;
    } else {
        soundIcon.dataset.muted = 'muted';
    }

    sound.toggle();
});

navbar.hamburger = {
    toggler: navbarHamburgerIcon,
    menu: document.getElementById('navbar-hamburger-menu'),
    isOpen: () => 'open' in navbar.dataset,
    open: () => {
        navbar.dataset.open = 'true';
        document.body.dataset.hamburgerOpen = 'true';

        const groups = navbar.hamburger.menu.querySelectorAll('[data-animate]');
        let rotation = -5;

        groups.forEach((group) => {
            rotation = rotation * -1;

            animate(group, {
                rotate: [rotation, 0],
                translateY: [30, 0]
            }, {
                duration: 0.3,
                easing: 'ease-in-out'
            });
        });

        animate(navbar.hamburger.menu, {
            visibility: ['hidden', 'visible'],
            opacity: [0, 1]
        }, {
            duration: 0.3,
            easing: 'ease-in-out'
        });
    },
    close: () => {
        delete navbar.dataset.open;
        delete document.body.dataset.hamburgerOpen;

        const groups = navbar.hamburger.menu.querySelectorAll('[data-animate]');
        let rotation = -5;

        groups.forEach((group) => {
            rotation = rotation * -1;

            animate(group, {
                rotate: [0, rotation],
                translateY: [0, 30]
            }, {
                duration: 0.3,
                easing: 'ease-in-out'
            });
        });

        animate(navbar.hamburger.menu, {
            opacity: [1, 0],
            visibility: ['visible', 'hidden']
        }, {
            duration: 0.3,
            easing: 'ease-in-out'
        });
    },
    toggle: () => {
        navbar.hamburger.isOpen() ? navbar.hamburger.close() : navbar.hamburger.open();
    }
};

navbarHamburgerIcon.addEventListener('click', navbar.hamburger.toggle);
