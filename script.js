// alerta simple
document.getElementById("btnAlerta").addEventListener("click", function () {
  alert("Hola profe 😄 (alerta con JavaScript)");
});

// validación súper básica
const form = document.getElementById("formContacto");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

const errNombre = document.getElementById("errNombre");
const errCorreo = document.getElementById("errCorreo");
const errMensaje = document.getElementById("errMensaje");
const msg = document.getElementById("msg");

function mostrar(el, ok){
  el.classList.toggle("d-none", ok);
}

function correoValido(c){
  return c.includes("@") && c.includes(".");
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  let ok = true;

  if(nombre.value.trim() === ""){
    mostrar(errNombre, false); ok = false;
  } else {
    mostrar(errNombre, true);
  }

  if(!correoValido(correo.value.trim())){
    mostrar(errCorreo, false); ok = false;
  } else {
    mostrar(errCorreo, true);
  }

  if(mensaje.value.trim() === ""){
    mostrar(errMensaje, false); ok = false;
  } else {
    mostrar(errMensaje, true);
  }

  if(ok){
    msg.className = "alert alert-success";
    msg.textContent = "Se envió (simulado). Gracias.";
    msg.classList.remove("d-none");
    form.reset();
  }else{
    msg.className = "alert alert-danger";
    msg.textContent = "Faltan datos. Revisa el formulario.";
    msg.classList.remove("d-none");
  }
});
