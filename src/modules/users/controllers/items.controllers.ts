import pool from "../../../database/db";

import type { Request, Response } from "express";

import { 
    atualizarItemRepository, 
    buscarItemPorIdRepository, 
    criarItemRepository, 
    deletarItemRepository 
} from "../../items/repositories/itemsRepository"

export async function buscarItemController(req: Request, res: Response){
    try {

        const resultado = await pool.query('SELECT * FROM itens')

        return res.status(200).json(resultado.rows)
    } catch (error) {
        return res.status(500).json(error)
    }
   
}
export async function buscarItemPorIdController(req: Request, res: Response){
    
try{
    const {id} = req.params
    const numberId = Number(id)

    const resultado = await buscarItemPorIdRepository(numberId)

    return res.json(resultado.rows[0])

}catch(error){
    return res.status(500).json({mensagem: "houve um erro interno no servidor"})
}

}
export async function criarItemController(req: Request, res: Response){
    try {
        const {nome_item,categoria_item,valor_item} = req.body 

        const resultado = await criarItemRepository(nome_item, categoria_item, valor_item)

        return res.json(resultado.rows[0])
    } catch (error) {
        return res.status(500).json(error)
    }
    
}

export async function atualizarItemController(req: Request, res: Response){
    const {nome_item, categoria_item, valor_item} = req.body
    
    const {id_item} = req.params
    const numberId = Number(id_item)

    const resultado = await atualizarItemRepository(nome_item, categoria_item, valor_item,numberId)

    return res.status(201).json(resultado.rows)
}

export async function deletarItemController(req: Request, res: Response){
    try{
        const {id} = req.params
        const numberId = Number(id)
        const resultado = await deletarItemRepository(numberId)

        return res.status(204).json(resultado)

    }catch(error){
      return res.status(500).json(error)
    }
}