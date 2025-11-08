
$('.slider').slick({
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    prevArrow: '.next',
    nextArrow: '.prev'
})


$(document).ready(function(){
    $('.count').counterUp({
        // delay: 10,
        time: 2000
    })
})


// to top rocket
let toTop  = document.querySelector(".toTop"); 
console.log(toTop);

window.onscroll = function(){
    if(scrollY > 1000){
        toTop.style.bottom= '10%';
    }else{
        toTop.style.bottom= '-20%';
    }
};

toTop.addEventListener('click', ()=>{
    window.scrollTo({
        top: 0, 
        behavior: 'smooth'
    })
})

// handel cart 

let cart = document.querySelector('.cart');
let cartIcon = document.querySelector('.fa-cart-shopping');
let closeCart = document.querySelector('.fa-circle-xmark')

cartIcon.addEventListener('click',()=>{
    cart.classList.add('open')
    
});


closeCart.addEventListener('click',()=>{
    cart.classList.remove('open')
    
})




