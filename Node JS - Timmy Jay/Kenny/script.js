//TESTIMONIAL SLIDE
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    grabCursor: true,
    loop: true,
    autoplay: false, 
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  //LIGHT AND DARK MODE
  // let mode = document.getElementById('mode');
  //       mode.onclick = function () {
  //           document.body.classList.toggle('dark-theme');
  //           if (document.body.classList.contains("dark-theme")) {
  //               mode.src = "Images/Moon.png";
  //           }else{
  //               mode.src = "Images/Sun.png";
  //           }
  //       };
let mode = document.getElementById('mode');
mode.onclick = function () {
  document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains("dark-theme")) {
      localStorage.setItem("darkMode", true);
      mode.src = "Images/Moon.png";
    } else {
      localStorage.setItem("darkMode", false);
      mode.src = "Images/Sun.png";
    }
};
    
// Check if dark mode is saved in local storage and apply it
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-theme");
  mode.src = "Images/Moon.png";
} else {
  document.body.classList.remove("dark-theme");
  mode.src = "Images/Sun.png";
}