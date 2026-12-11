import pool from "../../../../database/db"

export async function buscarItemPorIdRepository(id: any){
    try{
    const resultado = await pool.query("SELECT * FROM ITENS WHERE id_item = $1",[id])

    return resultado
    }catch(error){
        throw new Error ("erro interno no servidor")
    }
}
export async function criarItemRepository (
    nome_item: string,
    categoria_item: string,
    valor_item: number)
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
    id_item: any)
    {
    try{
    const resultado = await pool.query(
        'UPDATE itens SET nome_item = $1, categoria_item = $2, valor_item = $3 WHERE id_item = $4 RETURNING *',[nome_item, categoria_item, valor_item, id_item]
    )
    return resultado
    }catch(error){
        throw new Error("erro interno no servidor")
    }
}
export async function deletarItemRepository(id_item: any){
    try{
    const resultado = await pool.query('DELETE FROM itens WHERE id_item = $1',[id_item])

    return resultado
    }catch(error){
        throw new Error ("erro interno no servidor")
    }
}