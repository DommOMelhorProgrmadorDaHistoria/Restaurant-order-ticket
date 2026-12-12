import { Router } from "express";
import {abrirComandaController, fecharComandaController } from "../../comandas/controllers/comandaController";

const rotaComandas = Router()

rotaComandas.patch('/:id_comanda/abrir',abrirComandaController)
rotaComandas.patch ('/:id_comanda/fechar',fecharComandaController)
export default rotaComandas