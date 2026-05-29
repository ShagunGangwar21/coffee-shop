
const navLinks = document.querySelectorAll(".nav_menu .nav_link")
const menuOpenButton = document.querySelector("#menu_open_button")
const menucloseButton = document.querySelector("#menu_close_button")

menuOpenButton.addEventListener("click",()=>{
    // toggle mobilr menu visibility
    document.body.classList.toggle("show-mobile-menu")
});

// close menu when the close button is cliked
menucloseButton.addEventListener("click",()=> menuOpenButton.click());
// close menu when the nav link is cliked
navLinks.forEach(link =>{
  link.addEventListener("click", () => menuOpenButton.click());
});

//  Initialize Swiper
const swiper = new Swiper('.slider_wrapper', {

  loop: true,
  grabCursor:true,
  spaceBetween: 25,


  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

//    reponisve breakpoints
  breakpoints:{
    0:{
        slidesPerView:1
    },
    768:{
        slidesPerView:2
    },
    1024:{
        slidesPerView:3
    }
  }
});