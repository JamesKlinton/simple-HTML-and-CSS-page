const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu')

hamburger.addEventListener('click', mobileMenu);

function mobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}
const dropdownButton = document.querySelectorAll('.dropdown');
const answer = document.querySelectorAll('.side-answer');


dropdownButton.addEventListener('click', () => {
    answer.style.display = 'block';
})