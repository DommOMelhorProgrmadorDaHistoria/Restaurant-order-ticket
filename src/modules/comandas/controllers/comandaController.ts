import { abrirComandaRepository, fecharComandaRepository } from "../repositories/comandaRepository";
import type { Request, Response } from "express";
export async function abrirComandaController(req: Request, res: Response){
    const {id_comanda} = req.params
    const resultado = await abrirComandaRepository(id_comanda)

    return res.status(200).json(resultado.rows)
}
export async function fecharComandaController(req: Request, res: Response){
    const {id_comanda} = req.params
    const resultado = await fecharComandaRepository(id_comanda)

    return res.status(200).json(resultado.rows)
}