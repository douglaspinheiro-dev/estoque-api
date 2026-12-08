import db from '../database/database.js'

class ProdutoModel {

    constructor({
        id,
        preco,
        nome
    }) {
        this.id = id
        this.preco = preco
        this.nome = nome
    }

    criar(){
        return db("produtos").insert({
            nome: this.nome,
            preco: this.preco
        }).then((result) => {
            this.id = result[0]
        }).catch((err) => {
            console.log(err)
        })
    }
    alterar(){}
    apagar(){}
    listar(){
        return db("produtos").select("id","nome", "preco")
            .catch(err => console.log(err))
    }
}

export default ProdutoModel

