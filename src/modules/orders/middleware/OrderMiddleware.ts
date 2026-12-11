import type { NextFunction, Request, Response } from "express";
import { validarPedido, validarRequestPedido } from "../validators/pedidoValidator";
import { buscarPedidoPorIdRepository } from "../repositories/PedidosRepository";
export function PedidoMiddleware(req: Request, res: Response, next: NextFunction)
{
  const {id} = req.body

    if (!validarPedido(id)){
        return res.status(400).json({mensagem: "numero do pedido inválido, tente novamente"})
    }  
    next()
}
export async function requestPedidoMiddleware(req: Request, res: Response, next: NextFunction){
    const {id} = req.params

    const resultado = await buscarPedidoPorIdRepository(id)

    if (!resultado || resultado.rowCount === 0){
        return res.status(404).json({mensagem: "pedido não encontrado"})
    }
    next()
}