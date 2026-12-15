import { Router } from "express";
import { 
    buscarPedidoController, 
    buscarPedidoPorIdController, 
    criarPedidoController, 
    deletarPedidoController 
} from "../controllers/garçomController";
import { PedidoMiddleware, requestPedidoMiddleware } from "../../orders/middleware/OrderMiddleware";



const rotaPedidos = Router()

rotaPedidos.get('',buscarPedidoController)

rotaPedidos.get('/:id',requestPedidoMiddleware,buscarPedidoPorIdController)

rotaPedidos.post('',PedidoMiddleware,criarPedidoController)

rotaPedidos.delete('/:id',requestPedidoMiddleware,deletarPedidoController)

export default rotaPedidos