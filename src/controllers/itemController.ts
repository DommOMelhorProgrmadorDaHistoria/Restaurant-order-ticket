import pool from "../database/db";

import type { Request, Response } from "express";
import type { itens } from "../types/itens";

import { validarItem } from "../validators/item.validators/itemValidator";
import { validarCategoria } from "../validators/item.validators/categoriaValidator";
import { validarValor } from "../validators/item.validators/valorValidator";


export async function buscarItem(req: Request, res: Response){
    const resultado = await pool.query('SELECT * FROM itens')

    return res.status(200).json(resultado.rows)
}
export async function buscarItemPorId(req: Request, res: Response){ // REFATORAR DEPOIS
    
try{
    const {id} = req.params

    const select_itens = await pool.query("SELECT * FROM ITENS WHERE id_item = $1",[id])

    if (select_itens.rows.length === 0){
        return res.status(404).json({mensagem: "item não encontrado"})
    }
    else if (!select_itens){
        return res.status(404).json({mensagem: "item não encontrado ou não existe"})
    }

    return res.json(select_itens.rows[0])

}catch(error){
    return res.status(500).json({mensagem: "houve um erro interno no servidor"})
}

}
export async function criarItem(req: Request, res: Response){ // REFATORAR DEPOIS
    const {nome_item,categoria_item,valor_item}: itens = req.body 

    if (!validarItem(nome_item)){
    return res.status(400).json({mensagem: `campo nome_item inválido, tente novamente`})}
    
    else if (!validarCategoria(categoria_item)){
        return res.status(400).json({mensagem: "campo categoria_item inválido"})
    }
    else if(!validarValor(valor_item)){
        return res.status(400).json({mensagem: "campo valor_item inválido"})
    }
    
    const resultado =  await pool.query("INSERT INTO itens (nome_item,categoria_item,valor_item)        VALUES ($1,$2,$3) RETURNING *",[nome_item,categoria_item,valor_item])

    return res.json(resultado.rows[0])
}

export async function atualizarItem(req: Request, res: Response){
    const {nome_item, categoria_item, valor_item} = req.body // REFATORAR DEPOIS
    const {id} = req.params

     if (!validarItem(nome_item)){
    return res.status(400).json({mensagem: `campo nome_item inválido, tente novamente`})}
    
    else if (!validarCategoria(categoria_item)){
        return res.status(400).json({mensagem: "campo categoria_item inválido"})
    }
    else if(!validarValor(valor_item)){
        return res.status(400).json({mensagem: "campo valor_item inválido"})
    }


    const resultado = await pool.query(
        'UPDATE itens SET nome_item = $1, categoria_item = $2, valor_item = $3 WHERE id_item = $4 RETURNING *',[nome_item, categoria_item, valor_item, id]
    )

    return res.status(201).json(resultado.rows)
}