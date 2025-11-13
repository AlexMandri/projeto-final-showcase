const menu = document.getElementById('menu');
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');


console.log(openMenu);
const menuLinks = menu.querySelectorAll('a');

function closeMobileMenu() {
    menu.classList.remove('menu-active');

    document.body.classList.remove('no-scroll');

    setTimeout(() => {
        if (openMenu.style.display === 'none') {
            openMenu.removeAttribute('style');
        }
    }, 300);
}

openMenu.addEventListener('click', () => {
    menu.classList.add('menu-active');

    document.body.classList.add('no-scroll');

    openMenu.style.display = 'none';

  
});

closeMenu.addEventListener('click', closeMobileMenu);

menuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});
