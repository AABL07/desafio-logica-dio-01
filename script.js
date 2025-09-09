/*Desafio do Classificador de Nível do Heroi*/

/*Declarando variáveis*/
let nomeHeroi = "Cloversvaldo da Silva";
let numeroEXP = 1200;
let nivel = "";

/*Estruturas de decisões*/

if (numeroEXP < 1000) {
    nivel = "Ferro";
} else if (numeroEXP >= 1001 && numeroEXP <= 2000) {
    nivel = "Bronze";
} else if (numeroEXP >= 2001 && numeroEXP <= 5000) {
    nivel = "Prata";
} else if (numeroEXP >= 5001 && numeroEXP <= 7000) {
    nivel = "Ouro";
} else if (numeroEXP >= 7001 && numeroEXP <= 8000) {
    nivel = "Platina";
} else if (numeroEXP >= 8001 && numeroEXP <= 9000) {
    nivel = "Ascendente";
} else if (numeroEXP >= 9001 && numeroEXP <= 10000) {
    nivel = "Imortal";
} else if (numeroEXP >= 10001) {
    nivel = "Radiante";
}

/*Saída do código*/ 
console.log(`O Herói de nome ${nomeHeroi} está no nível ${nivel}`);


/*Estrutura de repetição*/ 
console.log("Quais caminhos o nosso herói pode alcançar? Veja a lista abaixo para mais informações:");
for (let exp = 0; exp <= numeroEXP; exp += 100) {
    let atualNivel = "";
    if (exp < 1000) atualNivel = "Ferro";
    else if (exp >= 1001 && exp <= 2000) atualNivel = "Bronze";
    else if (exp >= 2001 && exp <= 5000) atualNivel = "Prata";
    else if (exp >= 5001 && exp <= 7000) atualNivel = "Ouro";
    else if (exp >= 7001 && exp <= 8000) atualNivel = "Platina";
    else if (exp >= 8001 && exp <= 9000) atualNivel = "Ascendente";
    else if (exp >= 9001 && exp <= 10000) atualNivel = "Imortal";
    else if (exp >= 10001) atualNivel = "Radiante";

    console.log(`EXP: ${exp} => Nível: ${atualNivel}`);
}