export default class Api_modelo{

    guardar_cliente(lista_cliente, obj_cliente){
        //get -> toma la info
        let lista = JSON.parse(localStorage.getItem(lista_cliente));
        if (lista == null) {
            lista = [];
        }

        lista.push(obj_cliente);
        //set -> sobre-escribe la info
        localStorage.setItem(lista_cliente,JSON.stringify(lista));
    }

    imprimir_cliente(){
        const info = JSON.parse(localStorage.getItem("cliente"));
        console.log(info);
    }
}