import { Router } from "express";
import {abrirComandaController } from "../../comandas/controllers/comandaController";

const rotaComandas = Router()

rotaComandas.patch('/:id_comanda',abrirComandaController)
export default rotaComandas