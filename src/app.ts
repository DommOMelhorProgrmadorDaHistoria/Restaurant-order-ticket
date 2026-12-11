import "dotenv/config"
import express from "express"
rotaItens
import rotaPedidos from "./modules/funcionarios/garcom/routes/garcom.routes"
import rotaItens from "./modules/funcionarios/manager/routes/itens.routes"
const app = express()
app.use(express.json())
app.use('/itens',rotaItens)
app.use('/pedidos',rotaPedidos)

export default app
