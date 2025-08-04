let vida = 60
let energia = 48
let xp = 800
let nivel = 3
let ouro = 10
let valorEspada = 50

//Quero que Ayla compre uma espada que custa 75,
//para isso preiso saber se possuo dinheiro.

if(ouro >= valorEspada) {
    console.log('Obaaaa, espada comprada com sucesso')
    ouro -= valorEspada
} else {
    let diferente = valorEspada - ouro
    console.log('Eae pobrinho, faltam:', diferente + ' moedas de ouro :(')
}
console.log('Saldo final:', ouro)

//Parte 1 - Estado de saude de Ayla
if(vida >= 80){
    console.log('Ayla está em ótima forma')
}else if(vida >= 40){
    console.log('Ayla está ferida, mas ainda pode lutar')
}else{
    console.log('Ayla está emestado critico, recue!')
}

//Parte 2 - Missão

if(vida >= 50 && energia >= 50){
    console.log('Ayla está no calabouço')
}else{
    console.log('Ayla nã pode seguir no calabouço')
}

//Parte 3 - Nivel
if (xp >= 1000){
    nivel++
    console.log('Ayla subiu para o nivel', nivel)
}else{
    console.log('Adquira mais xp para subir de mivel')
}

if (ouro >= 300){
    console.log('Ayla comprou a armadura mágica')
}else{
    console.log('Ayla não tem xp suficiente')
}