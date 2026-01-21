document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.mobile-menu li a');

    const toggleMenu = () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    burger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
});

// GSAP
gsap.registerPlugin(ScrollTrigger);

gsap.from(".card", {
    duration: 1,           
    y: 50,                 
    autoAlpha: 0,          
    stagger: 0.2,          
    ease: "power2.out",   // curva de animación
    scrollTrigger: {
        trigger: ".card-container", 
        start: "top 70%",
        toggleActions: "play none none none" 
    }
});

gsap.from(".other-route-day", {
    duration: 1,           
    y: 50,                 
    autoAlpha: 0,          
    stagger: 0.2,          
    ease: "power2.out",   // curva de animación
    scrollTrigger: {
        trigger: ".route-3", 
        start: "top 60%",
        toggleActions: "play none none none" 
    }
});

gsap.from(".other-route-day-2", {
    duration: 1,           
    y: 50,                 
    autoAlpha: 0,          
    stagger: 0.2,          
    ease: "power2.out",   // curva de animación
    scrollTrigger: {
        trigger: ".route-4", 
        start: "top 60%",
        toggleActions: "play none none none" 
    }
});

// animacion elemento que sube
const elementosUp = document.querySelectorAll(".upwards");
elementosUp.forEach((el) => {
  gsap.from(el, {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    scrollTrigger: {
      trigger: el, // se auto triggerean
      start: "top 70%",
      toggleActions: "play none none none"
    }
  });
});


// Usando la libreria SplitType
// separa el titulo en letras
const miTitulo = new SplitType('.title-big', { types: 'chars, words' });

gsap.from(miTitulo.chars, {
    scrollTrigger: {
        // duration: 1,
        trigger: '.title-big',
        start: 'top 80%',
        end: 'top 20%',
        scrub: false,
    },
    y: 200,               
    opacity: 0,           
    stagger: 0.05,        
    duration: 0.8,
    ease: "power4.out",
});