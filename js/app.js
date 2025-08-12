$(document).ready(function(){
    //hero slider
    $('#hero-slider').owlCarousel({
    loop:true,
    margin:0,
    nav:true,//for hide .. below
    items:1,
    smartSpeed:1000, //for speed slow of slider 
    dots:false,
    autoplay:true,

    navText:['PREV','NEXT'], //text of button of slider
    responsive:{
        0:{
           nav: false, //at small screen it will not previous and next on slider
        },
        768:{
            nav:true, //but it will not show 
        }
    }
});


  //project slider
    $('#project-slider').owlCarousel({
    loop: true,
    margin: 0,
    nav: false,
    smartSpeed: 1000,
    dots: true,
    autoplay:true,
    margin:24,
    navText:['PREV','NEXT'], //text of button of slider
    responsive: {
        0: {
            items: 1,
            nav:false,
            margin:0,
        },
        768: {
            items: 2,
        },
        1140: {
            items: 2,
            center:true,
            
        }
    }
});
$('.owl-carousel').owlCarousel({
    loop:true,
    margin:0,
    nav:false,
    dots:true,
    items:1,
    smartSpeed: 1000,
    autoplay:true,
    
});
})

