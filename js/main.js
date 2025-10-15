// gnb
$(".gnb > li").mouseenter(function () {
  $(this).find(".depth2").stop().fadeIn();
});

$(".gnb > li").mouseleave(function () {
  $(this).find(".depth2").stop().fadeOut();
});

// mgnb
$(".btn_ham").click(function () {
  $(".dim").fadeIn();
  $(".mgnb_wrap").animate({
    "right": "0"
  });
});
$(".mgnb_close").click(function () {
  $(".dim").fadeOut();
  $(".mgnb_wrap").animate({
    "right": "-100%"
  });
});

//검색영역
$(".btn_search").click(function () {
  $(".search").fadeIn();
});

$(".search_close").click(function () {
  $(".search").fadeOut();
});

// visual 슬라이드
const visual_list = new Swiper(".visual_list", {
  loop: true,
  effect: "fade",
  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".prd-next", //다음 버튼
    prevEl: ".prd-prev", //이전 버튼
  },
});

// about 슬라이드
const about_txt_list = new Swiper(".about_txt_list", {
  effect: "fade", // fade 효과 슬라이드
  fadeEffect: { // fade 효과에서 겹치지않게
    crossFade: true
  },
  autoplay: {
    delay: 3000, // 슬라이드가 머무르는 시간, 5000=5초
    disableOnInteration: false
  },
});
const about_img_list = new Swiper(".about_img_list", {
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
  },
});


/* 아래 컨트롤러 설정으로 연동 가능. 무조건 맨 아래로, 위에 초기화 설정 X */

// 슬라이드 2개 연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

// prd 슬라이드
const prd_list = new Swiper(".prd_list", {
  slidesPerView: 1, //모바일 갯수
  breakpoints: {
    1200: { slidesPerView: 3, },
    650: { slidesPerView: 2, },
  },

  centeredSlides: true,
  loop: true, // 보이는 갯수 * 2 만큼의 슬라이드가 처리
  navigation: {
    nextEl: ".swiper-button-next", //다음 버튼
    prevEl: ".swiper-button-prev", //이전 버튼
  },

});

$(".collect ul li").click(function () {
  $(this).addClass("active").siblings().removeClass("active");
});

