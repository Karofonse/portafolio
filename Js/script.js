document.write('<script src="./Js/menu.js"></script>')

// Variables
let abrirMen = document.querySelector('.mensajeBienvenida');
let btnCerrarC = document.getElementById('cerrarCon');
let botonContactame = document.getElementById('botContactame')
let contentLogo = document.querySelector('#miLogo')

//event listeners del window cargando
window.onload = load;
//Funciones

contentLogo.innerHTML = `Andrea<span>Fonseca</span>`;

// abrir badge de bienvenida
botonContactame.addEventListener('click', abrirContacto )

function abrirContacto() {
    abrirMen.style.top = '0px';
}
//funcion mostrar mensaje de contacto cuando la pagina cargue
function load(){
    if(window.onload = true) {
        setTimeout(function() {
    },30000)
    }
};

//funcion cerrar mensaje contacto
btnCerrarC.addEventListener('click', cerrarMen)

function cerrarMen() {
    abrirMen.style.top = '-1000px'
}

// validar formulario
const nombre = document.querySelector('.nombre').value
const correo = document.querySelector('.email').value
const mensaj = document.querySelector('.mensaje').value
const botonValidar = document.querySelector('#btnValidar')
const alerta = document.getElementById('alerta')

var mensajeHTML = `
    <div class="alert alert-danger" role="alert">
        Llene todos los campos.
    </div>
`;

// funcion validar formulario
botonValidar.addEventListener('click', () => {

    if(nombre === '' || correo === '' || mensaj === ''){
        alerta.innerHTML = mensajeHTML;
    }else {
        alerta.innerHTML = '';
    }
})