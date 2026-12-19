import type { Request, Response, NextFunction } from "express";
import { validarItem } from "../validators/item.validators/itemValidator";
import { validarValor } from "../validators/item.validators/valorValidator";
import { validarCategoria } from "../validators/item.validators/categoriaValidator";
import { buscarItemPorIdRepository } from "../repositories/itemsRepository";
import { buscarPedidoPorIdRepository } from "../../orders/repositories/PedidosRepository";

export function validarItemBody(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { nome_item, categoria_item, valor_item } = req.body;

    if (!validarItem(nome_item)) {
        return res.status(400).json({
            mensagem: "campo nome_item inválido, tente novamente"
        });
    }

    if (!validarCategoria(categoria_item)) {
        return res.status(400).json({
            mensagem: "campo categoria_item inválido"
        });
    }

    if (!validarValor(valor_item)) {
        return res.status(400).json({
            mensagem: "campo valor_item inválido"
        });
    }
   

    next();
}
export async function validarRequestItem(req: Request, res: Response, next: NextFunction){
    interface RequestParams {
        id?: string;
    }
    const {id}: RequestParams = req.params ?? {}

    if (
         typeof id !== "string" || 
         isNaN(Number(id)) || 
         id.trim() === "" || 
         Number(id) <= 0 || 
         Number(id) > Number.MAX_SAFE_INTEGER ||
         !Number.isInteger(Number(id))
       ){
        return res.status(400).json({ mensagem: "id inválido" })
    }
    const idNumber = Number(id)
    const resultado = await buscarItemPorIdRepository(idNumber)
    
    if (!resultado || resultado.rowCount === 0){
        return res.status(404).json({mensagem: "item não encontrado"})
    }

    
    
    next()
}

