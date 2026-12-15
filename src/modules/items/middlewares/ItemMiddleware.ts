import type { Request, Response, NextFunction } from "express";
import { validarItem } from "../validators/item.validators/itemValidator";
import { validarValor } from "../validators/item.validators/valorValidator";
import { validarCategoria } from "../validators/item.validators/categoriaValidator";
import { buscarItemPorIdRepository } from "../repositories/itemsRepository";

export function validarAtualizacaoItem(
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
    const {id} = req.params

    const resultado = await buscarItemPorIdRepository(id)
    if (! resultado || resultado.rowCount === 0){
        return res.status(404).json({mensagem: "item não encontrado"})
    }
    
    next()
}