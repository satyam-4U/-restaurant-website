/*=========================================
        BACK TO TOP
=========================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backToTop.style.display="flex";

}else{

backToTop.style.display="none";

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/*=========================================
        AOS
=========================================*/

if(typeof AOS!=="undefined"){

AOS.init({

duration:900,

once:true

});

}
/*=========================================
        HERO PARALLAX
=========================================*/

const hero = document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

    if(!hero) return;

    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;

    hero.style.backgroundPosition =
    `${50 + x}% ${50 + y}%`;

});