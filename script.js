let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {

    slides.forEach(slide => {
        slide.style.display = "none";
    });

    currentSlide++;

    if (currentSlide > slides.length) {
        currentSlide = 1;
    }

    slides[currentSlide - 1].style.display = "block";

    setTimeout(showSlides, 4000);
}

showSlides();
