import "dotenv/config"
import express from "express"

import rotaItens from "./modules/users/routes/itens.routes"
import rotaPedidos from "./modules/users/routes/garcom.routes"

const app = express()

app.use(express.json())

app.use('/itens',rotaItens)

app.use('/pedidos',rotaPedidos)

export default app
