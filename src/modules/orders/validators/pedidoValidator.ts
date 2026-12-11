import { buscarPedidoPorIdRepository, criarPedidoRepository } from "../repositories/PedidosRepository"
export function validarPedido(id: number){
    if (!id || id <= 0){
        return false
    }
    return true
}
export function validarRequestPedido(id: any){
     if (!id || id <=0){
        return false
    }
    return true
}

 
