let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dots span");

function showSlide(n){

if(n >= slides.length){
slideIndex = 0;
}

if(n < 0){
slideIndex = slides.length - 1;
}

slides.forEach(slide => slide.classList.remove("active"));
dots.forEach(dot => dot.classList.remove("active"));

slides[slideIndex].classList.add("active");
dots[slideIndex].classList.add("active");
}

function nextSlide(){
slideIndex++;
showSlide(slideIndex);
}

function prevSlide(){
slideIndex--;
showSlide(slideIndex);
}

function currentSlide(n){
slideIndex = n;
showSlide(slideIndex);
}

setInterval(nextSlide, 4000);

showSlide(slideIndex);