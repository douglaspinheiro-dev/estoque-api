import jwt from 'jsonwebtoken'
import { Password } from "../utils/password";
import UsuarioModel from "../models/usuarioModel";

import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url';
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url))});

class AuthController {

    async login(req,res,next) {
        const { email, senha } = req.body
        const usuario = new UsuarioModel(req.body)

        if (!email || !senha) {
            return res.status(400).json({
                erro: true,
                mensagem: "Email e senha obrigatórios"
            })
        }

        const resultado = await usuario.buscarPorEmail()
        if(!resultado) {
            return res.status(401).json({
                erro: true,
                mensagem: "Credenciais Inválidas"
            })
        }

        const senhaValida = await Password.verify(senha, resultado.senha)
        if(!senhaValida){
            return res.status(401).json({
                erro: true,
                mensagem: "Credenciais Inválidas"
            })
        }

        if(!process.env.JWT_TOKEN) {
            throw new Error('Variavel de ambiente não preenchida: JWT_TOKEN')
        }

        const token = jwt.sign({
            id: resultado.id,
            nome: resultado.nome,
            email: resultado.email
        }, process.env.JWT_TOKEN, {expiresIn: '2h'})

        return res.status(200).json({
            mensagem:'Login realizado com sucesso',
            usuario: {
                id: resultado.id,
                nome: resultado.nome,
                email: resultado.email
            },
            token
        })
    }
}
export default AuthController