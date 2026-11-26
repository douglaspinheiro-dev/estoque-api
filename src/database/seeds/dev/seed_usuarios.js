// adicionar process.env.senhaAdmin no arquivo .env para alterar a senha do admin



export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('usuarios').del()
  await knex('usuarios').insert([
    { 
      id: 1, 
      nome: 'Administrador do sistema',
      login: 'admin',
      senha: '12345',
      email: 'admin@email.com'
    },
  ]);
};
