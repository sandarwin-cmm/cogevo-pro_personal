$(function () {
  var swp = new Swiper('.swiper-container', {
    slidesPerView: 1,
    spaceBetween: 30,

    // Pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // Scrollbar
    scrollbar: {
      el: '.swiper-scrollbar',
    },
    // Responsive
    breakpoints: {
      // width >= pixel
      640: {
        slidesPerView: 1,
      },
      1024: {
        slidesPerView: 2,
      },
      1280: {
        slidesPerView: 3,
      },
    }
  })
});