import pool from "../../../database/db";

export async function abrirComandaRepository(id_comanda: number){
const resultado = await pool.query(`
    update comandas 
    SET status = 'aberta'
    WHERE id_comanda = $1
    RETURNING *
`,[id_comanda])
return resultado
}
export async function fecharComandaRepository(id_comanda: number){
    const resultado = await pool.query 
    (`
        update comandas
        SET status = 'fechada'
        WHERE id_comanda = $1
        RETURNING *`
    ,[id_comanda])
    return resultado
}
export async function adicionarPedido(id_comanda: number, id_pedido: number){
    const resultado = await pool.query(`
        INSERT INTO comandas (id_itens_pedido)
            `)
}

