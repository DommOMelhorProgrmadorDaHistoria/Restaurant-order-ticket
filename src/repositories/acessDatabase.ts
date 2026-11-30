import pool from "../database/db";

export async function buscarPedidosRepository(){
    const resultado = await pool.query(`
      SELECT 
       nome_item,
       categoria_item,
       valor_item,
       itens_pedido.quantidade_item,
       pedidos.numero_pedido,
       (itens.valor_item * itens_pedido.quantidade_item) AS subtotal
       FROM itens
    
    INNER JOIN itens_pedido
    ON itens.id_item = itens_pedido.item_id
    
    INNER JOIN pedidos
    ON pedidos.id_pedido = itens_pedido.pedido_id
    `)

    return resultado.rows
}
export async function buscarPedidoPorIdRepository(dados: any){
      const resultado = await pool.query(`
      SELECT 
         nome_item,
         categoria_item,
         valor_item,
         itens_pedido.quantidade_item,
         pedidos.numero_pedido,
         (itens.valor_item * itens_pedido.quantidade_item) AS subtotal
      FROM itens

         INNER JOIN itens_pedido
         ON itens.id_item = itens_pedido.item_id

         INNER JOIN pedidos
         ON pedidos.id_pedido = itens_pedido.pedido_id

      WHERE pedidos.numero_pedido = $1`, [dados])

    return resultado
}