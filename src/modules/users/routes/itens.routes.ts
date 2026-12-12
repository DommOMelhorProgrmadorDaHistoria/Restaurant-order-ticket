import {Router} from "express"
import {
    atualizarItemController, 
    buscarItemController, 
    buscarItemPorIdController, 
    criarItemController, 
    deletarItemController 
} from "../controllers/items.controllers"
import { validarAtualizacaoItem } from "../../itens/middlewares/ItemMiddleware"
const rotaItens = Router()

rotaItens.get('/',buscarItemController)

rotaItens.get('/:id',buscarItemPorIdController)

rotaItens.post("/",validarAtualizacaoItem,criarItemController)

rotaItens.put('/:id_item',validarAtualizacaoItem,atualizarItemController)

rotaItens.delete('/:id',deletarItemController)


export default rotaItens
