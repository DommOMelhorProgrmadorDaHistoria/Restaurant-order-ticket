import type { Request, Response } from "express";
import { 
   buscarPedidosRepository,
   buscarPedidoPorIdRepository,
   criarPedidoRepository,
   deletarPedidoRepository } from "../../orders/repositories/PedidosRepository"


export async function buscarPedidoController(req: Request, res: Response){
try{
   const resultado = await buscarPedidosRepository()

   return res.status(200).json(resultado)

}catch(error){

    console.error(error)
    
    return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function buscarPedidoPorIdController(req: Request, res: Response){
try{
   const {id} = req.params

   const resultado = await buscarPedidoPorIdRepository(id)

   return res.status(200).json(resultado.rows)
      
}catch(error){
      console.error(error)
      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function criarPedidoController(req: Request, res: Response){
try{
    const {id}: {id: number} = req.body

   const resultado = await criarPedidoRepository(id)

   return res.status(201).json(resultado.rows)
}
    catch(error){
        console.error(error)
        return res.status(500).json({mensagem: "houve um erro no servidor"})
    }
   }
export async function deletarPedidoController(req: Request, res: Response){
   try{
      
      let {id} = req.params

      const resultado = await deletarPedidoRepository(id)

      return res.status(204).json(resultado)

   }catch(error){

      console.error(error)

      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}


