gsap.registerPlugin(ScrollTrigger); // registrar plugin

//hacer una variable



const figura = document.querySelector(".shape-fixed");


//setear el estado inicial de la figura 

gsap.set(figura, {
    rotation:0, 
    backgroundColor: "hsl(0,100%,50%)", //hue-matiz, saturacion- intencidad, light-presencia de luz
    opacity: 1,
    borderRadius: "5%",
}); 

//animacion a partir del scroll

gsap.to(figura, {
    x: () => window.innerWidth - figura.offsetWidth - -300,
    rotation:360,
    borderRadius: "50%",
    opacity: 0.2,
    backgroundColor: "hsl(0,100%,50%)",
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top", //cuando el top del trigger llegue al top del viewport
        end: "bottom top", //cuando el bottom del trigger llegue al top del viewport
        scrub: true, //sincroniza la animacion con el scroll
        invalidateOnRefresh: true, //recalcula las posiciones al refrescar la pagina
    },
}
);



