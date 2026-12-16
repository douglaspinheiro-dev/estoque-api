import UsuarioModel from "../models/usuarioModel.js";
import { Password } from "../utils/password.js";

// class UsuarioController {
//     static criar(req,res,next){
//         let usuario = new UsuarioModel(req.body)
//         Password.hash(usuario.senha)
//             .then(senhaHash => {
//                 usuario.senha = senhaHash
//                 usuario.criar()
//                     .then(() => {
//                         res.status(2001).json({
//                             "status": "Criado",
//                             "codigo": 201,
//                             "usuario": usuario
//                         })
//                     })
//             })
//     }
// }

class UsuarioController {
    static async criar(req,res,next){

        try {
            let usuario = new UsuarioModel(req.body)
            usuario.senha = await Password.hash(usuario.senha)
            await usuario.criar()
            res.status(201).json({
                "status": "Criado",
                "codigo": 201,
                "usuario": usuario
            })
        } catch (error) {
            next(error)
        }
    }
}

export default UsuarioController