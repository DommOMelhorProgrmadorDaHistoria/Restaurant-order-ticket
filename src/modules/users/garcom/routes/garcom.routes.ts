import { Router } from "express";
import { 
    buscarPedido, 
    buscarPedidoPorNumero, 
    criarNovoPedido, 
    deletarPedido 
} from "../controllers/garçomController";

const rotaPedidos = Router()

rotaPedidos.get('',buscarPedido)
rotaPedidos.get('/:id',buscarPedidoPorNumero)
rotaPedidos.post('',criarNovoPedido)
rotaPedidos.delete('/:id',deletarPedido)

export default rotaPedidos