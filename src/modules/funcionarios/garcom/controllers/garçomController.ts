import type { Request, Response } from "express";
import { 
   buscarPedidosRepository,
   buscarPedidoPorIdRepository,
   criarPedidoRepository,
   deletarPedidoRepository } from "../repositories/PedidosRepository"
import { validarPedido } from "../../manager/validators/pedidoValidator/pedidoValidator";


export async function buscarPedido(req: Request, res: Response){
try{
   const resultado = await buscarPedidosRepository()

   return res.status(200).json(resultado)

}catch(error){

    console.error(error)
    
    return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function buscarPedidoPorNumero(req: Request, res: Response){
try{
   const {id} = req.params

   const resultado = await buscarPedidoPorIdRepository(id)

   return res.status(200).json(resultado.rows)
      
}catch(error){
      console.error(error)
      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}

export async function criarNovoPedido(req: Request, res: Response){
try{
    const {id}: {id: number} = req.body

      if (!validarPedido(id))
      {
        return res.status(400).json("insira um número válido")
      }

   const resultado = await criarPedidoRepository(id)

   return res.status(201).json(resultado.rows[id])
}
    catch(error){
        console.error(error)
        return res.status(500).json({mensagem: "houve um erro no servidor"})
    }
   }
export async function deletarPedido(req: Request, res: Response){
   try{
      
      let {id} = req.params

      const resultado = await deletarPedidoRepository(id)

      return res.status(204).json(resultado)

   }catch(error){

      console.error(error)

      return res.status(500).json({mensagem: "houve um erro no servidor"})
   }
}


