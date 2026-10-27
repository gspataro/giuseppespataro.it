import Swiper from "swiper";
import { Navigation } from "swiper/modules";

new Swiper('.swiper.slider-blog', {
    modules: [Navigation],
    slidesPerView: 1,
    spaceBetween: window.getComputedStyle(document.body).getPropertyValue('--spacing-sm').replace('rem', '') * parseFloat(getComputedStyle(document.documentElement).fontSize) + 'px',
    navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next'
    },
    breakpoints: {
        430: {
            slidesPerGroup: 2,
            slidesPerView: 2
        },
        990: {
            slidesPerGroup: 3,
            slidesPerView: 3
        },
        1440: {
            slidesPerGroup: 4,
            slidesPerView: 4
        }
    }
});
