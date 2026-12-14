
document.querySelectorAll(".place-category").forEach((category) => {

    const slider = category.querySelector(".place-slider");

    const swiperElement = slider.querySelector(".place-swiper");

    const previousButton = slider.querySelector(".place-prev");

    const nextButton = slider.querySelector(".place-next");


    new Swiper(swiperElement, {

        slidesPerView: 3,
        spaceBetween: 18,

        speed: 600,
        grabCursor: true,

        watchOverflow: true,

        navigation: {
            prevEl: previousButton,
            nextEl: nextButton
        },

        breakpoints: {

            0: {
                slidesPerView: 1,
                spaceBetween: 12
            },

            768: {
                slidesPerView: 2,
                spaceBetween: 16
            },

            1024: {
                slidesPerView: 3,
                spaceBetween: 20
            }

        }

    });

});
