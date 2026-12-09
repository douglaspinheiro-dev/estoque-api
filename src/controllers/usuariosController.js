import UsuarioModel from "../models/usuarioModel.js";
import { Password } from "../utils/password.js";

class UsuarioController {
    static criar(req,res,next){
        let usuario = new UsuarioModel(req.body)
        Password.hash(usuario.senha)
            .then(senhaHash => {
                usuario.senha = senhaHash
                usuario.criar()
                    .then(() => {
                        res.status(201).json({
                            "status": "Criado",
                            "codigo": 201,
                            "usuario": usuario
                        })
                    })
            })
    }
}
