import pool from "../database/db";

export async function buscarItemPorIdRepository(id: any){
    const resultado = await pool.query("SELECT * FROM ITENS WHERE id_item = $1",[id])

    return resultado
}