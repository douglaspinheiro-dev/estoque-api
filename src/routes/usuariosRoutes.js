import {Router} from 'express'
const router = Router()

import UsuariosController from '../controllers/usuariosController.js'

router.post('/', UsuariosController.criar)

// router.put('/:id',UsuariosController.alterar)

// router.delete('/:id',UsuariosController.apagar)

// router.get('/', UsuariosController.listar)

export default router