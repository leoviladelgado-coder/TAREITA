// 1️⃣ Crear variables

let boton = document.getElementById("botonMagico");
let titulo = document.getElementById("titulo");
let contador = 0;

// 2️⃣ Crear función

function magia() {


    contador++;


    titulo.textContent = "¡Has hecho clic " + contador + " veces!";

 
    let colores = ["lightblue", "lightgreen", "lightpink", "lightyellow", "lavender"];
    let colorAleatorio = colores[Math.floor(Math.random() * colores.length)];

    document.body.style.backgroundColor = colorAleatorio;



}


boton.addEventListener("click", magia);