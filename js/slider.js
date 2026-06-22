/*=========================================
        TESTIMONIAL AUTO SLIDER
=========================================*/

const track = document.querySelector(".testimonial-track");

if(track){

let position = 0;

setInterval(()=>{

const cards = document.querySelectorAll(".testimonial-card");

if(cards.length===0) return;

position++;

if(position>=cards.length){

position=0;

}

track.style.transform=`translateX(-${position*390}px)`;

},3000);

}