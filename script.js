let numero= prompt("Inserisci un numero da 1 a 9999:");

function contaCifre (num) {
    let cifre = 0
    if (num < 1 ){
        return "Il numero inserito non è valido.";
    }
    if (num >= 0 && num <= 9) {
        cifre = 1
        return cifre;
    } else if (num >= 10 && num <= 99) {
        cifre = 2
        return cifre;
    } else if (num >= 100 && num <= 999) {
        cifre = 3
        return cifre;
    } else if (num >= 1000 && num <= 9999) {
        cifre = 4
        return cifre;
    } else if (num > 9999) {
        return "Numero troppo grande.";
    }
}

console.log(contaCifre(numero));