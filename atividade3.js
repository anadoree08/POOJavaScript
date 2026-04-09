//Estudos de POO em JavaScript

//Procedural
let conta1 = {
    titular: "Ana",
    saldo: 1000,
    depositar: function(valor){
        this.saldo += valor;
    },
    sacar: function(valor){
        if(valor <= this.saldo){
            this.saldo -= valor;
        }
    }
}

let conta2 = {
    titular: "João",
    saldo: 2000,
    depositar: function(valor){
        this.saldo += valor;
    },
    sacar: function(valor){
        if(valor <= this.saldo){
            this.saldo -= valor;
        }
    }
}

console.log(`
Titular: ${conta1.titular},
Saldo: ${conta1.saldo}
`);

//POO
class ContaBancaria{
    titular;
    saldo;

    constructor(titular, saldo){
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(valor){
        this.saldo += valor;
    }

    sacar(valor){
        if(valor <= this.saldo){
            this.saldo -= valor;
        } else {
            return "Saldo insuficiente!";
        }
    }

    toString(){
        return `Titular: ${this.titular},
                Saldo: ${this.saldo}`;
    }
}

let c1 = new ContaBancaria("Ana", 1000);
let c2 = new ContaBancaria("João", 2000);

c1.depositar(500);
c2.sacar(300);

console.log(c1.toString());
console.log(c2.toString());