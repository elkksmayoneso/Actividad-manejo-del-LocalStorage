export default class Api_modelo{
    constructor(){
        this.info_key
    }

    verificar_almacenamiento(){
        let lista = JSON.parse(localStorage.getItem(this.info_key));
        if (lista == null) {
            localStorage.setItem(info_key, JSON.stringify([]));
        }
    }

    existe_cliente(obj_cliente){

    return localStorage.getItem(this.info_key).some(cliente => cliente.nombre === obj_cliente.nombre && cliente.apellido === obj_cliente.apellido && cliente.rol === obj_cliente.rol);
    }
    
    guardar_cliente(lista_cliente, obj_cliente){
        let lista = this.verificar_almacenamiento(lista_cliente);

        if (!this.existe_cliente(lista, obj_cliente)) {
            lista.push(obj_cliente);
            localStorage.setItem(lista_cliente,JSON.stringify(lista));
            return true
        }else{
            return false
        }
    }

    imprimir_cliente(){
        const info = JSON.parse(localStorage.getItem("cliente"));
        console.log(info);
    }

}