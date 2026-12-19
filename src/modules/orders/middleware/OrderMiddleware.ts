import type { NextFunction, Request, Response } from "express";
import { validarPedido, validarRequestPedido } from "../validators/pedidoValidator";
import { buscarPedidoPorIdRepository } from "../repositories/PedidosRepository";
export function validarBodyPedido(req: Request, res: Response, next: NextFunction)
{
  const {id, id_comanda} = req.body ?? {}

    if (!validarPedido(id)){
        return res.status(400).json({mensagem: "Número do pedido inválido. Use apenas números positivos."})
    }

    if (
        id_comanda === undefined ||
        id_comanda === null ||
        (typeof id_comanda === "string" && id_comanda.trim() === "")
    ) {
        return res.status(400).json({mensagem: "O id_comanda é obrigatório."})
    }

    next()
}
export async function validarRequestPedidoMiddleware(req: Request, res: Response, next: NextFunction){
    try {
        const {id} = req.params

        if (!validarRequestPedido(id)) {
            return res.status(400).json({mensagem: "Número do pedido inválido. Use apenas números positivos."})
        }
        const numberId = Number(id)

        const resultado = await buscarPedidoPorIdRepository(numberId)

        if (!resultado || resultado.rowCount === 0){
            return res.status(404).json({mensagem: "pedido não encontrado"})
        }
        next()
    } catch (error) {
        console.error(error)
        return res.status(500).json({mensagem: "erro interno no servidor"})
    }
}