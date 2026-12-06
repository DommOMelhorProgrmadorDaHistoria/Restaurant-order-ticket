import {Router} from "express"
import { 
    atualizarItem, 
    buscarItem, 
    buscarItemPorId, 
    criarItem, 
    deletarItem 
} from "../controllers/itemController"

import { validarAtualizacaoItem } from "../middlewares/ItemMiddleware"

const rotaItens = Router()

rotaItens.get('/',buscarItem)
rotaItens.get('/:id',validarAtualizacaoItem,buscarItemPorId)

rotaItens.post("/",validarAtualizacaoItem,criarItem)

rotaItens.put('/:id',validarAtualizacaoItem,atualizarItem)

rotaItens.delete('/:id',validarAtualizacaoItem,deletarItem)


export default rotaItens
