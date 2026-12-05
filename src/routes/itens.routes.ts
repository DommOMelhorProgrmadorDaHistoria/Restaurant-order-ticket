import {Router} from "express"
import { atualizarItem, buscarItem, buscarItemPorId, criarItem, deletarItem } from "../controllers/itemController"
import { validarAtualizacaoItem } from "../middlewares/ItemMiddleware"
const rotaItens = Router()

rotaItens.get('/',buscarItem)
rotaItens.get('/:id',buscarItemPorId)

rotaItens.post("/",criarItem,validarAtualizacaoItem)

rotaItens.put('/:id',atualizarItem,validarAtualizacaoItem)

rotaItens.delete('/:id',deletarItem,validarAtualizacaoItem)


export default rotaItens
