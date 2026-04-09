// Estudos Avançados de POO em JS

//Criação de uma Classe

class Veiculo{ //abstract class somente funcionar no TypeScript
    //atributos Privado (encapsulamento)
    #marca;
    #modelo;
    #ano;

    //constructor
    constructor(marca, modelo, ano){
        this.#marca = marca;
        this.#modelo = modelo;
        this.#ano = ano;
    }

    // getters and setters publics
    getMarca(){ //pegam o valor do atributo privado
        return this.#marca;
    }

    getModelo(){
        return this.#modelo;
    }

    getAno(){
        return this.#ano;
    }

    setMarca(marca){
        this.#marca = marca;
    }

    setModelo(modelo){
        this.#modelo = modelo;
    }

    setAno(ano){
        this.#ano = ano;
    }

    //método de Acesso
    exibirInfo(){
        console.log(
            `Marca: ${this.#marca}\nModelo: ${this.#modelo}\nAno: ${this.#ano}`
        );
    }
}

//Instanciar Obj de Veiculo
let veiculo1 = new Veiculo("Toyota", "Corolla", 2020);
let veiculo2 = new Veiculo("Honda", "Civic", 2022);

veiculo1.exibirInfo();
veiculo2.exibirInfo();

//alterar o ano do veiculo1

veiculo1.setAno(2021);
veiculo1.exibirInfo();

//herança em POO (Extends)

class Carro extends Veiculo{
    //novo atributos para carro
    #quantidadePortas;

    //cosntrutor
    constructor(marca, modelo, ano, quantidadePortas){
        super(marca, modelo, ano); //chama os atributos da superclasse
        this.#quantidadePortas = quantidadePortas;
    }

    getQuantidadePortas(){
        return this.#quantidadePortas;
    }

    setQuantidadePortas(qtd){
        this.#quantidadePortas = qtd;
    }

    //método de acesso
    exibirInfo(){//polimorfismo
        super.exibirInfo();
        console.log(`Quantidade de portas: ${this.#quantidadePortas}`);
    }
}

//instanciar OBJ de Carro

let carro1 = new Carro("Ford", "Focus", 2018, 4);
let carro2 = new Carro("Chevrolet", "Onix", 2023, 4);
let carro3 = new Carro("Fiat", "Mobi", 2021, 2);

carro1.exibirInfo();
carro1.setQuantidadePortas(2);
carro1.exibirInfo();

carro2.exibirInfo();
carro2.setQuantidadePortas(4);
carro2.exibirInfo();

carro3.exibirInfo();
carro3.setQuantidadePortas(4);
carro3.exibirInfo();