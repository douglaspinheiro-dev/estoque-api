import {Router} from 'express'
const router = Router()

import produtosRoutes from './produtosRoutes.js'
import usuariosRoutes from './usuariosRoutes.js'

// registrar e montar as rotas de produtos
router.use('/produtos', produtosRoutes)
router.use('/usuarios', usuariosRoutes)


export default router