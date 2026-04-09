//Estudos de POO em JavaScript

//Procedural
let funcionario1 = {
    nome: "João",
    salario: 3000,
    cargo: "Vendedor",
    aumentarSalario: function(percentual){
        this.salario += this.salario * (percentual / 100);
    }
}

let funcionario2 = {
    nome: "Maria",
    salario: 5000,
    cargo: "Gerente",
    aumentarSalario: function(percentual){
        this.salario += this.salario * (percentual / 100);
    }
}

console.log(`
Nome: ${funcionario1.nome},
Cargo: ${funcionario1.cargo},
Salário: ${funcionario1.salario}
`);

//POO
class Funcionario{
    nome;
    salario;
    cargo;

    constructor(nome, salario, cargo){
        this.nome = nome;
        this.salario = salario;
        this.cargo = cargo;
    }

    aumentarSalario(percentual){
        this.salario += this.salario * (percentual / 100);
    }

    toString(){
        return `Nome: ${this.nome},
                Cargo: ${this.cargo},
                Salário: ${this.salario}`;
    }
}

let f1 = new Funcionario("João", 3000, "Vendedor");
let f2 = new Funcionario("Maria", 5000, "Gerente");

f1.aumentarSalario(10);
f2.aumentarSalario(20);

console.log(f1.toString());
console.log(f2.toString());