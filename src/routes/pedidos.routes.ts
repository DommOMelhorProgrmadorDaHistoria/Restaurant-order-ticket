import { Router } from "express";
import { buscarPedido, buscarPedidoPorNumero, criarNovoPedido } from "../controllers/pedidoController";

const rotaPedidos = Router()

rotaPedidos.get('',buscarPedido)
rotaPedidos.get('/:id',buscarPedidoPorNumero)
rotaPedidos.post('',criarNovoPedido)

export default rotaPedidos