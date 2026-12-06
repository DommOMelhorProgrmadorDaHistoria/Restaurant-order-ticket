import pool from "../database/db";

import type { Request, Response } from "express";

import { buscarItemPorIdRepository } from "../repositories/ItensRepository";

export async function buscarItem(req: Request, res: Response){
    const resultado = await pool.query('SELECT * FROM itens')

    return res.status(200).json(resultado.rows)
}
export async function buscarItemPorId(req: Request, res: Response){ // REFATORAR DEPOIS
    
try{
    const {id} = req.params

    const resultado = await buscarItemPorIdRepository(id)

    return res.json(resultado.rows[0])

}catch(error){
    return res.status(500).json({mensagem: "houve um erro interno no servidor"})
}

}
export async function criarItem(req: Request, res: Response){ // REFATORAR DEPOIS
    const {nome_item,categoria_item,valor_item} = req.body 
    
    const resultado =  await pool.query("INSERT INTO itens (nome_item,categoria_item,valor_item)VALUES ($1,$2,$3) RETURNING *",[nome_item,categoria_item,valor_item])

    return res.json(resultado.rows[0])
}

export async function atualizarItem(req: Request, res: Response){
    const {nome_item, categoria_item, valor_item} = req.body
    
    const {id} = req.params

    const resultado = await pool.query(
        'UPDATE itens SET nome_item = $1, categoria_item = $2, valor_item = $3 WHERE id_item = $4 RETURNING *',[nome_item, categoria_item, valor_item, id]
    )

    return res.status(201).json(resultado.rows)
}

export async function deletarItem(req: Request, res: Response){
try{
  const {id} = req.params

  const resultado = await pool.query('DELETE FROM itens WHERE id_item = $1',[id])
    
  return res.status(204).json(resultado)

}catch(error){
      return res.status(500).json(error)
    }
}