import {Router} from "express"
import {
    atualizarItem, 
    buscarItem, 
    buscarItemPorId, 
    criarItem, 
    deletarItem 
} from "../controllers/items.controllers"
import { validarAtualizacaoItem } from "../../../itens/middlewares/ItemMiddleware"
const rotaItens = Router()

rotaItens.get('/',buscarItem)
rotaItens.get('/:id',buscarItemPorId)

rotaItens.post("/",validarAtualizacaoItem,criarItem)

rotaItens.put('/:id_item',validarAtualizacaoItem,atualizarItem)

rotaItens.delete('/:id',deletarItem)


export default rotaItens
