// Classe abstrata (abstração)
class Veiculo {
    constructor(marca, modelo) {
        if (this.constructor === Veiculo) {
            throw new Error("Classe abstrata não pode ser instanciada diretamente");
        }
        this.marca = marca;
        this.modelo = modelo;
    }

    // Método comum
    ligar() {
        console.log(`${this.marca} ${this.modelo} está ligado!`);
    }

    // Método herdeiras
    acelerar() {
        throw new Error("O método acelerar deve ser implementado pela subclasse");
    }
}

// Classe herdeira 1
class Carro extends Veiculo {
    acelerar() {
        console.log(`${this.marca} ${this.modelo} acelerou a 100 km/h!`);
    }
}

// Classe herdeira 2
class Moto extends Veiculo {
    acelerar() {
        console.log(`${this.marca} ${this.modelo} acelerou a 80 km/h!`);
    }
}

// Criando instâncias (objetos)
const carro1 = new Carro("Toyota", "Corolla");
const carro2 = new Carro("Honda", "Civic");
const moto1 = new Moto("Yamaha", "MT-07");

// Usando os métodos
carro1.ligar();
carro1.acelerar();

carro2.ligar();
carro2.acelerar();

moto1.ligar();
moto1.acelerar();