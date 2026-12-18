import {Router} from "express"
import {
    atualizarItemController, 
    buscarItemController, 
    buscarItemPorIdController, 
    criarItemController, 
    deletarItemController 
} from "../controllers/items.controllers"
import { validarItemBody, validarRequestItem } from "../../items/middlewares/ItemMiddleware"
const rotaItens = Router()

rotaItens.get('/',buscarItemController)

rotaItens.get('/:id',validarRequestItem,buscarItemPorIdController)

rotaItens.post("/",validarItemBody,criarItemController)

rotaItens.put('/:id_item',validarItemBody,atualizarItemController)

rotaItens.delete('/:id',deletarItemController)


export default rotaItens
