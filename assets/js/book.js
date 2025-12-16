document.addEventListener('DOMContentLoaded', () => {
    setupSlider('desktop-slider');
    setupSlider('mobile-slider');
});

function setupSlider(containerID) {
    const container = document.getElementById(containerID);
    
    if (!container) return;

    const slides = container.querySelectorAll('.slide');
    const nextBtn = container.querySelector('.next-btn');
    const prevBtn = container.querySelector('.prev-btn');
    
    let currentIndex = 0;

    function showSlide(index) {
        if (index >= slides.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slides.length - 1;
        } else {
            currentIndex = index;
        }

        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
    });
}