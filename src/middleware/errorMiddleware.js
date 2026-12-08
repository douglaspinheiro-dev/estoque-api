import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url))});


export default function (err,req,res,next) {
    console.log('Erro na Aplicação: ', err.stack || err.message)

    // obtem o status code definido no erro ou assume 500 (Erro do Servidor)
    const statusCode = err.statusCode || err.status || 500;

    return res.status(statusCode).json({
        erro: true,
        mensagem: err.message || 'Erro interno no servidor',
        stack: process.env.NODE_ENV === 'development' ? err.stack : ''

    })

    
}

