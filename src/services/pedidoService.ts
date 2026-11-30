export async function criarPedido(numero_pedido: number){
    if (numero_pedido <= 0){
        throw new Error ("o número é inválido")
    }
}