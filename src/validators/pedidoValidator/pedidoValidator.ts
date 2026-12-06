export function validarPedido(id: number){
    if (!id || id <= 0 || !typeof id){
        return false
    }
    return true
}