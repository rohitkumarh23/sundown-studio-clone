window.addEventListener("load", function () {

    var tl = gsap.timeline();

    document.querySelectorAll("#loader h1").forEach((elem) => {

        tl.to(elem, {
            opacity: 1,
            duration: 0.4
        })

        tl.to(elem, {
            opacity: 0,
            duration: 0.4,
            delay: 0.2
        })

    });

    tl.to("#loader", {
        top: "-100%",
        duration: 1,
        ease: "power4.inOut"
    });

    tl.to("#loader", {
        top: "-100%",
        duration: 1,
        ease: "power4.inOut",
        onComplete: function () {
            const scroll = new LocomotiveScroll({
                el: document.querySelector('#main'),
                smooth: true
            });
        }
    })

});

const scoll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});



var fixed = document.querySelector('#fixed')
var elemC = document.querySelector('#elem-container')

elemC.addEventListener('mouseenter', function () {
    fixed.style.display = 'block'

})

elemC.addEventListener('mouseleave', function () {
    fixed.style.display = 'none'
})

var elems = document.querySelectorAll('.elem')

elems.forEach(function (e) {
    e.addEventListener('mouseenter', function () {
        var image = e.getAttribute('data-image')
        fixed.style.backgroundImage = `url(${image})`

    })
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

