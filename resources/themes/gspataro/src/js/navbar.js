const navbar = document.getElementById('navbar');
const navbarHamburgerIcon = document.getElementById('navbar-hamburger-icon');

navbarHamburgerIcon.addEventListener('click', () => {
    if (navbar.dataset.open) {
        delete navbar.dataset.open;
        delete document.body.dataset.hamburgerOpen;
        return;
    }

    navbar.dataset.open = 'true';
    document.body.dataset.hamburgerOpen = 'true';
});
