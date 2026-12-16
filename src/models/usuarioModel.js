import db from '../database/database.js'

class UsuarioModel {

    constructor({
       id,
       nome,
       email,
       senha
    } = {}) {
        this.id = id
        this.nome = nome
        this.email = email
        this.senha = senha
    }
    
    criar(){
        delete this.id
        return db('usuarios')
            .insert(this)
            .then(result => {
                delete this.senha
                this.id = result[0]
            })
    }
    alterar(){}
    apagar(){}
    listar(){}
    buscarPorId(){
        return db('usuarios')
            .select('id','nome','email')
            .where({id: this.id})
    }

    buscarPorEmail(){
        return db('usuarios')       
            .where({email: this.email}).first();
    }
}
export default UsuarioModel

