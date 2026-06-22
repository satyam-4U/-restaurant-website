/*==================================================
            PREMIUM ANIMATIONS
==================================================*/

// ==========================
// SCROLL REVEAL
// ==========================

const revealElements = document.querySelectorAll(
`
.section-header,
.hero-content,
.hero-image,
.food-card,
.offer-card,
.about-content,
.about-images,
.gallery-item,
.testimonial-card,
.contact-card,
.info-box
`
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

revealElements.forEach(el=>{

observer.observe(el);

});

// ==========================
// BUTTON RIPPLE
// ==========================

const buttons = document.querySelectorAll(
".btn,.order-btn,.offer-btn"
);

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});