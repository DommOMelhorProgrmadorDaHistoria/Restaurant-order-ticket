import type { QueryResult } from "pg"
import pool from "../../../database/db"

interface item{
    id: string,
    nome_item: string,
    categoria_item: string,
    valor_item: number
}

export async function buscarItemPorIdRepository(id: number): Promise<QueryResult<item>> {
    const resultado = await pool.query("SELECT * FROM ITENS WHERE id_item = $1",[id])

    return resultado
}
export async function criarItemRepository (
    nome_item: string,
    categoria_item: string,
    valor_item: number): Promise<QueryResult<item>>
{
  try{
      const resultado =  await pool.query("INSERT INTO itens (nome_item,categoria_item,valor_item)VALUES ($1,$2,$3) RETURNING *",[nome_item,categoria_item,valor_item])
      return resultado
    }catch(error){
        throw new Error ("erro interno no servidor")
        }
}

export async function atualizarItemRepository(
    nome_item: string,
    categoria_item: string,
    valor_item: number,
    id_item: number): Promise<QueryResult<item>>
    {
    try{
    const resultado = await pool.query<item>(
        'UPDATE itens SET nome_item = $1, categoria_item = $2, valor_item = $3 WHERE id_item = $4 RETURNING *',[nome_item, categoria_item, valor_item, id_item]
    )
    return resultado
    }catch(error){
        throw new Error("erro interno no servidor")
    }
}
export async function deletarItemRepository(id_item: number): Promise<QueryResult<item>>{
    try{
    const resultado = await pool.query('DELETE FROM itens WHERE id_item = $1',[id_item])

    return resultado
    }catch(error){
        throw new Error ("erro interno no servidor")
    }
}