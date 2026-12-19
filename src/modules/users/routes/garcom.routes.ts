import { Router } from "express";
import { 
    buscarPedidoController, 
    buscarPedidoPorIdController, 
    criarPedidoController, 
    deletarPedidoController 
} from "../controllers/garçomController";
import { validarRequestPedidoMiddleware, validarBodyPedido } from "../../orders/middleware/OrderMiddleware";



const rotaPedidos = Router()

rotaPedidos.get('',buscarPedidoController)

rotaPedidos.get('/:id',validarRequestPedidoMiddleware,buscarPedidoPorIdController)

rotaPedidos.post('',validarBodyPedido,criarPedidoController)

rotaPedidos.delete('/:id',validarRequestPedidoMiddleware,deletarPedidoController)

export default rotaPedidos