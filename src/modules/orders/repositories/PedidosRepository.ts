import pool from "../../../database/db"
import type { QueryResult } from "pg"
export async function buscarPedidosRepository(){
    const resultado = await pool.query(`
     SELECT 
         itens.nome_item,
         itens.categoria_item,
         itens.valor_item,
            SUM(itens_pedido.quantidade_item) AS quantidade_item,
         pedidos.numero_pedido,
            SUM(itens.valor_item * itens_pedido.quantidade_item) AS subtotal,
         pedidos.data_pedido,
         itens_pedido.status
      FROM itens
   INNER JOIN itens_pedido
     ON itens.id_item = itens_pedido.item_id
   INNER JOIN pedidos
    ON pedidos.id_pedido = itens_pedido.pedido_id
      GROUP BY 
         pedidos.numero_pedido,
         itens.id_item,
         itens.nome_item,
         itens.categoria_item,
         itens.valor_item,
         pedidos.data_pedido,
         itens_pedido.status;
      `)


   return resultado.rows
}

export async function buscarPedidoPorIdRepository(dados: number): Promise<QueryResult<any>>{
   const resultado = await pool.query(`
       SELECT 
         itens.nome_item,
         itens.categoria_item,
         itens.valor_item,
            SUM(itens_pedido.quantidade_item) AS quantidade_item,
         pedidos.numero_pedido,
            SUM(itens.valor_item * itens_pedido.quantidade_item) AS subtotal,
         pedidos.data_pedido,
         itens_pedido.status
      FROM itens
   INNER JOIN itens_pedido
     ON itens.id_item = itens_pedido.item_id
   INNER JOIN pedidos
    ON pedidos.id_pedido = itens_pedido.pedido_id
    WHERE pedidos.id_pedido = $1
      GROUP BY 
         pedidos.numero_pedido,
         itens.id_item,
         itens.nome_item,
         itens.categoria_item,
         itens.valor_item,
         pedidos.data_pedido,
         itens_pedido.status;
         `,[dados])
      return resultado
      
}

export async function criarPedidoRepository(id: string, id_comanda: string): Promise<QueryResult<any>> {
   try {
      const resultado = await pool.query(`
         INSERT INTO pedidos (numero_pedido, id_comanda) 
         VALUES ($1,$2) RETURNING *`, [id,id_comanda]
      );

      return resultado;
   }  catch (error: any) {
      if (error.code === '23505') { // Unique violation in PostgreSQL
         throw new Error('Pedido com este número já existe.');
      }
      throw error;
   }
}
export async function deletarPedidoRepository(id: number): Promise<QueryResult<any>>{
   try{
      const resultado = await pool.query('DELETE FROM pedidos WHERE id_pedido = ($1) RETURNING *',[id])
      return resultado
   }
   catch(error){
      throw new Error ("erro interno no servidor")
   }
   
   
}