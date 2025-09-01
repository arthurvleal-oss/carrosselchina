const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slides img').length;
let index = 0;

function mostrarSlide(n) {
    if (n < 0) {
        index = totalSlides - 1;
    } else if (n >= totalSlides) {
        index = 0;
    } else {
        index = n;
    }
    slides.style.transform = `translateX(${-index * 100}%)`;
}

function mudarSlide(n) {
    mostrarSlide(n);
}

document.querySelector('.esquerda').addEventListener('click', () => {
    mostrarSlide(index - 1);
});

document.querySelector('.direita').addEventListener('click', () => {
    mostrarSlide(index + 1);
});

mostrarSlide(index);