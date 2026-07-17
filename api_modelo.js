export default class Api_modelo{

    verificar_almacenamiento(lista_cliente){
        let lista = JSON.parse(localStorage.getItem(lista_cliente));
        if (lista == null) {
            lista = [];
            localStorage.setItem(lista_cliente, JSON.stringify(lista));
        }
        return lista;
    }

    guardar_cliente(lista_cliente, obj_cliente){
        let lista = this.verificar_almacenamiento(lista_cliente);
        lista.push(obj_cliente);
        localStorage.setItem(lista_cliente,JSON.stringify(lista));
    }
    
    imprimir_cliente(){
        const info = JSON.parse(localStorage.getItem("cliente"));
        console.log(info);
    }

}