import {Router} from 'express'
const router = Router()

import ProdutosController from '../controllers/produtosController.js'

router.post('/', ProdutosController.criar)

router.put('/:id',ProdutosController.alterar)

router.delete('/:id',ProdutosController.apagar)

router.get('/', ProdutosController.listar)

export default router