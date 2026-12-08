import {Router} from 'express'
const router = Router()

import produtosRoutes from './produtosRoutes.js'

// registrar e montar as rotas de produtos
router.use('/produtos', produtosRoutes)


export default router