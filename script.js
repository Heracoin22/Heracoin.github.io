// script.js

// Smooth Scrolling
const links = document.querySelectorAll('a[href^="#"]');

for (const link of links) {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetID = link.getAttribute('href');
        const targetSection = document.querySelector(targetID);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Form Validation
const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', function (e) {
        const inputs = form.querySelectorAll('input[required]');
        let valid = true;

        inputs.forEach(input => {
            if (!input.value) {
                valid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });

        if (!valid) {
            e.preventDefault();
            alert('Please fill out all required fields.');
        }
    });
});

// Interactive Features
const interactiveElements = document.querySelectorAll('.interactive');

interactiveElements.forEach(el => {
    el.addEventListener('mouseover', () => {
        el.classList.add('hover');
    });
    el.addEventListener('mouseout', () => {
        el.classList.remove('hover');
    });
});