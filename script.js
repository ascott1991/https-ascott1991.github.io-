// Learn More Button

const learnMoreBtn = document.getElementById("learnMoreBtn");

learnMoreBtn.addEventListener("click", () => {
    document
        .getElementById("features")
        .scrollIntoView({
            behavior: "smooth"
        });
});

// Dark/Light Theme Toggle

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});
