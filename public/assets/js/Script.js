$(document).ready(function(){
    let Menubar = $('.ShowMenu');
    let CloseMenu = $('.HideMenu');
    let SecondMenu = $('.SecondMenu');
    
    Menubar.on('click', function(){
        SecondMenu.addClass('ShowSmallNav').removeClass('HideSmallNav');
        Menubar.addClass('hidden').removeClass('flex');
        CloseMenu.addClass('flex').removeClass('hidden');
    });
    
    CloseMenu.on('click', function(){
        SecondMenu.addClass('HideSmallNav').removeClass('ShowSmallNav');
        CloseMenu.addClass('hidden').removeClass('flex');
        Menubar.addClass('flex').removeClass('hidden');
    });
    

    // *Navbar On Scroll
$(window).scroll(function() {
    if ($(window).scrollTop() > 50) {
      $('#navbar').addClass('OnScrollMenu');
    } else {
      $('#navbar').removeClass('OnScrollMenu');
    }
  });

// * Cart

let cartItems = $('.Cart');
let CartMenu = $('.CartMenu');
let CloseCart = $('.CloseCart');

cartItems.on('click', function(){
  CartMenu.addClass('ShowCart').removeClass('HideCart');
})
CloseCart.on('click',function(){
  CartMenu.addClass('HideCart').removeClass('ShowCart');
})


AOS.init();

})