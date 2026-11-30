import {Router} from "express"
import { atualizarItem, buscarItem, buscarItemPorId, criarItem } from "../controllers/itemController"
const rotaItens = Router()

rotaItens.get('/',buscarItem)
rotaItens.get('/:id',buscarItemPorId)
rotaItens.post("/",criarItem)
rotaItens.put('/:id',atualizarItem)


export default rotaItens
