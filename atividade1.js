//Estudos de POO em JavaScript

//Procedural
let produto1 = {
    nome: "Notebook",
    preco: 3000,
    estoque: 10,
    vender: function(qtd){
        this.estoque -= qtd;
    }
}

let produto2 = {
    nome: "Celular",
    preco: 2000,
    estoque: 20,
    vender: function(qtd){
        this.estoque -= qtd;
    }
}

console.log(`
Produto: ${produto1.nome},
Preço: ${produto1.preco},
Estoque: ${produto1.estoque}
`);

//POO
class Produto{
    nome;
    preco;
    estoque;

    constructor(nome, preco, estoque){
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    vender(qtd){
        this.estoque -= qtd;
    }

    repor(qtd){
        this.estoque += qtd;
    }

    toString(){
        return `Produto: ${this.nome},
                Preço: ${this.preco},
                Estoque: ${this.estoque}`;
    }
}

let p1 = new Produto("Notebook", 3000, 10);
let p2 = new Produto("Celular", 2000, 20);

p1.vender(2);
p2.repor(5);

console.log(p1.toString());
console.log(p2.toString());