// adicionar process.env.senhaAdmin no arquivo .env para alterar a senha do admin
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('../../../.env', import.meta.url))});


export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('usuarios').del()
  await knex('usuarios').insert([
    { 
      id: 1, 
      nome: 'Administrador do sistema',
      login: 'admin',
      senha: process.env.PASSWORD_ADMIN,
      email: process.env.EMAIL_ADMIN,
    },
  ]);
};
