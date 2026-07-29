const bannerSwiper = new Swiper('.banner-swiper', {
    loop: true,             // // Cho phép quay vòng lặp vô tận
    grabCursor: true,       // // Đổi con trỏ chuột thành hình bàn tay kéo vuốt
    autoplay: {
        delay: 4000,          // // Tự động chuyển slide sau 4 giây
        disableOnInteraction: false, // // Bấm/kéo xong vẫn tự chạy tiếp
    },

    // // Cấu hình nút bấm mũi tên
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

});