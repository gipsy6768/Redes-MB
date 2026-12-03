
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// ABRIR Y CERRAR MENU

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("visible");
    menuBtn.classList.toggle("activo");

});

// CERRAR MENU AL SELECCIONAR UNA OPCION

const enlaces = menu.querySelectorAll("a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {

        menu.classList.remove("visible");
        menuBtn.classList.remove("activo");

    });

});
