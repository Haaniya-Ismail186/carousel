const inner = document.querySelector('.carousel-inner');
const items = document.querySelectorAll('.carousel-item');
let index = 0;

document.querySelector('.next').addEventListener('click', () => {
    index = (index + 1) % items.length;
    inner.style.transform = `translateX(-${index * 100}%)`;
});

document.querySelector('.prev').addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length;
    inner.style.transform = `translateX(-${index * 100}%)`;
});