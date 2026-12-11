import pool from "../../../../database/db"

export async function buscarPedidosRepository(){
    const resultado = await pool.query(`
      SELECT 
       nome_item,
       categoria_item,
       valor_item,
       itens_pedido.quantidade_item,
       pedidos.numero_pedido,
       (itens.valor_item * itens_pedido.quantidade_item) AS subtotal,
       pedidos.data_pedido,
       itens_pedido.status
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
         (itens.valor_item * itens_pedido.quantidade_item) AS subtotal,
         pedidos.data_pedido,
         itens_pedido.status
      FROM itens

         INNER JOIN itens_pedido
         ON itens.id_item = itens_pedido.item_id

         INNER JOIN pedidos
         ON pedidos.id_pedido = itens_pedido.pedido_id

WHERE pedidos.numero_pedido = $1`, [dados])

return resultado
}

export async function criarPedidoRepository(numero_pedido: any){
   try {
      const resultado = await pool.query("INSERT INTO pedidos (numero_pedido) VALUES ($1) RETURNING *", [numero_pedido]);

      return resultado;
   } catch (error: any) {
      if (error.code === '23505') { // Unique violation in PostgreSQL
         throw new Error('Pedido com este número já existe.');
      }
      throw error;
   }
}
export async function deletarPedidoRepository(id: any){
   try{
      const resultado = await pool.query('DELETE FROM pedidos WHERE id_pedido = ($1) RETURNING *',[id])
      return resultado
   }
   catch(error){
      throw new Error ("erro interno no servidor")
   }
   
   
}