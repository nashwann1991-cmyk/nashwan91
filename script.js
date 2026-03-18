function openLightbox(img){
  let lightbox = document.getElementById("lightbox");
  let lightboxImg = document.getElementById("lightbox-img");
  lightbox.style.display="flex";
  lightboxImg.src = img.src;
}

function closeLightbox(){
  document.getElementById("lightbox").style.display="none";
}