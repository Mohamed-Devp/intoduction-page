const dropMenus = document.querySelectorAll('.drop');
const expandableMenus = document.querySelectorAll('.expandable');

const sidemenu = document.querySelector('.sidemenu');
const openMenu = document.querySelector('.open-menu');
const closeMenu = document.querySelector('.close-icon');

function toggleMenu(event) {
    const menu = event.currentTarget;
    menu.classList.toggle('open');
    menu.classList.toggle('close');
}

function toggleSidemenu() {
    sidemenu.classList.toggle('open');
}

function onMount() {
    dropMenus.forEach(menu => {
        menu.addEventListener('mouseenter', toggleMenu);
        menu.addEventListener('mouseleave', toggleMenu);
    });

    expandableMenus.forEach(menu => {
        menu.addEventListener('click', toggleMenu);
    });

    openMenu.addEventListener('click', toggleSidemenu);
    closeMenu.addEventListener('click', toggleSidemenu);
}

document.addEventListener('DOMContentLoaded', onMount);