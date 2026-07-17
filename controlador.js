import ClienteModelo from "./cliente_modelo.js";
import Api_modelo from "./Api_modelo.js";

const boton_registrar = document.getElementById("boton_registrar");
const mensaje = document.getElementById("mensaje");
const api = new Api_modelo();

boton_registrar.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;
    const apellido= document.getElementById("apellido").value;
    const rol = document.getElementById("rol").value;

    const cliente = new ClienteModelo(nombre,apellido,rol);

    
    if (cliente.validar_nombre()){
        api.guardar_cliente("cliente", cliente);
        api.imprimir_cliente();
        mensaje.textContent = "";
    }else{
        mensaje.textContent = "Nombre inválido: debe tener más de 3 caracteres.";
    }

});

