import type { Request, Response, NextFunction } from "express";
import { validarItem } from "../validators/item.validators/itemValidator";
import { validarCategoria } from "../validators/item.validators/categoriaValidator";
import { validarValor } from "../validators/item.validators/valorValidator";


export function validarAtualizacaoItem(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { nome_item, categoria_item, valor_item } = req.body;
    const {id} = req.params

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