import pool from "../database/db";
import type { Request, Response } from "express";
import {buscarPedidoPorIdRepository, buscarPedidosRepository } from "../repositories/acessDatabase";
import { criarPedido } from "../services/pedidoService";


export async function buscarPedido(req: Request, res: Response){

try{

   const resultado = await buscarPedidosRepository()

   return res.status(200).json(resultado)

 }catch(error){
    console.error(error)
    return res.status(500).json({mensagem: "houve um erro no servidor"})
    
 }
}

export async function buscarPedidoPorNumero(req: Request, res: Response){
   try{
      const {id} = req.params
      const resultado = await buscarPedidoPorIdRepository(id)

      return res.status(200).json(resultado.rows)
      
   }catch(error)
   {
      console.error(error)
      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function criarNovoPedido(req: Request, res: Response){
   let {id} = req.body
   

   const resultado = await pool.query("INSERT INTO pedidos (numero_pedido) VALUES ($1) RETURNING *",[id])
   

   return res.status(201).json(resultado.rows[0])
}


