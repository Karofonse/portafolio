// Variables
const botonMenu = document.querySelector('.icoMenu');
let contentMenu = document.querySelector('.linkMenu');
let iconoMenu = document.getElementById('icono');

let estadoM = false;

// Plantilla
function plantillaMenu() {
    const en = document.documentElement.lang === 'en';
    const t = en
        ? { inicio: 'Home', sobre: 'About', hab: 'Skills', port: 'Portfolio', plant: 'Templates', contacto: 'Contact' }
        : { inicio: 'Inicio', sobre: 'Sobre mí', hab: 'Habilidades', port: 'Portafolio', plant: 'Plantillas', contacto: 'Contacto' };
    return `
<div class="padre">
    <div>
        <a id="links" href="#">${t.inicio}</a>
        <a id="links" href="#sobreMi">${t.sobre}</a>
        <a id="links" href="#habilidades">${t.hab}</a>
        <a id="links" href="#portafolio">${t.port}</a>
        <a id="links" href="#redes">${t.plant}</a>
    </div>
    <div>
        <a href="#contacto" class="boton-1">${t.contacto}</a>
    </div>
</div>
`;
}

// Clases 
class AbMenu{
    openMenu(tipo){
        if(tipo === 'open'){
            contentMenu.innerHTML = plantillaMenu()
            contentMenu.className = 'openMenu';
            iconoMenu.name = 'close-outline';
            iconoMenu.style.color = 'white'; 
            iconoMenu.style.position = 'fixed'; 
            contentMenu.style.position = 'fixed'
        }
        if(tipo === 'close'){
            contentMenu.innerHTML = "";
            contentMenu.className = 'linkMenu'
            iconoMenu.name = 'menu-outline'
            iconoMenu.style.color = 'white';
            iconoMenu.style.position = 'relative'; 
        }
    };
};
// Event listener
botonMenu.addEventListener('click', abrirMenu);

// Funciones
function abrirMenu() {  

    const abMen = new AbMenu();
    switch(estadoM){
        case false:
            abMen.openMenu('open')
            estadoM = true;
            break;

        case true:
            estadoM = false;
            abMen.openMenu('close')
            break;
    }
}

