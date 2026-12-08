import ProdutoModel from '../models/produtoModel.js'

class ProdutoController {

    static criar(req,res) {
        let produto = new ProdutoModel(req.body)
        produto.criar()
            .then(resultado => {
                console.log(resultado)

                res.status(201).json({
                    "status": "Criado",
                    "codigo": 201,
                    "produto": produto
                })
            })
            .catch()

    }

    static alterar(req,res) {
        let id = req.params.id
        let produto = req.body
        res.status(200).json({
            "status": "Alterado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`
        })
    }

    static apagar(req,res) {
        let id = req.params.id
        res.status(200).json({
            "status": "Deletado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi deletado!`
        })
    }

    static listar(req,res) {
        res.status(200).json({
            "status": "OK",
            "codigo": 200,
            "mensagem": "Lista de produtos",
            "produtos": []

        })
    }

}

export default ProdutoController