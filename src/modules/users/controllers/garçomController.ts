import type { Request, Response } from "express";
import { 
   buscarPedidosRepository,
   buscarPedidoPorIdRepository,
   criarPedidoRepository,
   deletarPedidoRepository } from "../../orders/repositories/PedidosRepository"


export async function buscarPedidoController(req: Request, res: Response): Promise<Response>{
try{
   const resultado = await buscarPedidosRepository()

   return res.status(200).json(resultado)

}catch(error){

    console.error(error)
    
    return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function buscarPedidoPorIdController(req: Request, res: Response): Promise<Response>{
try{
   const {id} = req.params
   const numberId = Number(id)

   const resultado = await buscarPedidoPorIdRepository(numberId)

   return res.status(200).json(resultado.rows)
      
}catch(error){
      console.error(error)
      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function criarPedidoController(req: Request, res: Response){
try{
    const {id}: {id: string} = req.body
    const {id_comanda} = req.body

   const resultado = await criarPedidoRepository(id,id_comanda)

   return res.status(201).json(resultado.rows)
}
    catch(error){
        console.error(error)
        return res.status(500).json({mensagem: "houve um erro no servidor"})
    }
   }
export async function deletarPedidoController(req: Request, res: Response){
   try{
      
      const {id} = req.params
      const numberId = Number(id)

      const resultado = await deletarPedidoRepository(numberId)

      if (resultado.rowCount === 0) {
         return res.status(404).json({mensagem: "pedido não encontrado"})
      }

      return res.status(204).send()

   }catch(error){

      console.error(error)

      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}


