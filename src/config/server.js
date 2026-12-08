import express, { json, urlencoded } from 'express';
const app = express();

import {loggerMiddleware, errorMiddleware } from '../middleware/index.js'

// importando as rotas
import routes from '../routes/index.js'




// Middleware to formatar o body para JSON
app.use(json());
// Para formatar os dados do formulário (x-www-form-urlencoded)
app.use(urlencoded({ extended: true }));
// importar as rotas depois do middleware para formatar o body, caso contrário, não vai funcionar
app.use('/api', routes)

app.use(loggerMiddleware)

app.use(errorMiddleware)

export default app;