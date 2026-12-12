import { Router } from "express";
import { 
    buscarPedido, 
    buscarPedidoPorNumero, 
    criarNovoPedido, 
    deletarPedido 
} from "../controllers/garçomController";
import { PedidoMiddleware, 
        requestPedidoMiddleware 
} from "../../orders/middleware/OrderMiddleware";



const rotaPedidos = Router()

rotaPedidos.get('',buscarPedido)
rotaPedidos.get('/:id',requestPedidoMiddleware,buscarPedidoPorNumero)
rotaPedidos.post('',PedidoMiddleware,criarNovoPedido)
rotaPedidos.delete('/:id',deletarPedido)

export default rotaPedidos