/*=========================================
        GALLERY FILTER
=========================================*/

const galleryButtons =
document.querySelectorAll(".gallery-btn");

const galleryItems =
document.querySelectorAll(".gallery-item");

galleryButtons.forEach(button=>{

button.addEventListener("click",()=>{

galleryButtons.forEach(btn=>
btn.classList.remove("active"));

button.classList.add("active");

const filter =
button.dataset.filter;

galleryItems.forEach(item=>{

if(filter==="all"){

item.style.display="block";

return;

}

if(item.classList.contains(filter)){

item.style.display="block";

}else{

item.style.display="none";

}

});

});

});

/*=========================================
        LIGHTBOX
=========================================*/

const lightbox =
document.querySelector(".gallery-lightbox");

const lightboxImage =
document.getElementById("lightboxImage");

galleryItems.forEach(item=>{

item.addEventListener("click",()=>{

const img =
item.querySelector("img");

lightbox.classList.add("active");

lightboxImage.src = img.src;

});

});

document
.querySelector(".close-lightbox")
.addEventListener("click",()=>{

lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

});