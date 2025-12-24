const navToggle = document.getElementById('header_nav_toggle');
const navbar = document.querySelector('.navbar ul');

navToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});



const menuItems = document.querySelectorAll('.menu_item a');
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        if (navbar.classList.contains('active')) {
            navbar.classList.remove('active');
        }
    });
});



const arrowBtn = document.getElementById('arr-btn');
arrowBtn.addEventListener('click', () => {
    const nextSection = document.getElementById('about');
    nextSection.scrollIntoView({ behavior: 'smooth' });
});
