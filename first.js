const scroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true
});

var elemC=document.querySelector(".elem-container");
var fixed=document.querySelector(".fixed-image");
elemC.addEventListener("mouseenter",function(){
    fixed.style.display="block"

  })
var elemC = document.querySelector(".elem-container");
var fixed = document.querySelector(".fixed-image");
elemC.addEventListener("mouseleave", function(){
    fixed.style.display = "none ";  
});

var elems = document.querySelectorAll(".elem"); 
elems.forEach(element => {
    element.addEventListener("mouseenter", function() {
        var image = element.getAttribute("data-image");
        fixed.style.backgroundImage = `url(${image})`; 
    });
});





var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 30,
    
  });
    
    
