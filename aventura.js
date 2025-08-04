//Meu Personagens Informações
let nome = 'Leonard'
let vida = 100
let classe = 'Guerreiro'
let experiencia = 0
let nivel = 1
let mojo = 100
let xp = 0
let danoArma = 30 // esse dano afeta na vida do personagem

//Inimigo informações
let inimigo = 'Registro'
let vidaInimigo = 100
let poderInimigo = 30

//Inicio 
console.log('Bem vindo ao Aventura atualizada!')
console.log('---------------------------------------------------------')
console.log('Informações atuais do seu Persnagem:')
console.log('Vida:', vida + ' Classe:', classe)
console.log('Nível:', nivel + ' M', mojo)
console.log('XP:', xp + ' Experiência:', experiencia)
console.log('"M" (Mojo) é a moeda do Aventura, gaste com equipamentos e itens do jogo!')
console.log('')
console.log('Para poder iniciar, você precisa de uma arma, vamos escolher de acordo')
console.log('com a quantidade de Mojo que você possui.')

//Equipamentos mágicos
const NOMEARMA ='Espadinha Dan'
const NOMEARAMDURA = 'Capinha Celular'

//Luta compensou 150 de ouro
ouro += 150
//Mais 30 de XP
xp += 40
//Mais 10 de vida
vida += 10


//Decorrer da história
console.log('')
console.log(nome + ' seguiu em diante e se deparou com Silvio Santos. Ele lutou e ultilizou sua espada, a ', NOMEARMA + ', e foi logo')
console.log('observar suas informações: Recompensa: ', ouro + '; Nova armadura: ', NOMEARAMDURA + '; Mais 30 de XP: ', xp + '; Mais Vida: ', vida)
console.log('')
console.log(nome + ', feliz ao ser recompensado, ficou surpreso por encontrar Fátima logo a sua frente. Ele a entregou a carta de Wilian,')

//Aumentou seu nivel em 90
nivel += 90

//Atributos finais
ataqueTotal = nivel + danoArma
aumentoNivel = nivel + 9

console.log('mas era uma armadilha e ele lutou contra seguranças do SBT. Ultilizou sua armadura, a ', NOMEARAMDURA + ', que lhe protegeu e o fez ganhar novamente.')
console.log(nome + ' ultilizou um Fatality e obteve um aumento no seu nivel: ', aumentoNivel)

//Variavel Booleandas
let ganhou = nivel > 5 && vida > 0

console.log('Após toda essa aventura, ', nome + ' finalmente encontrou Fatima (dessa vez a real) e logo entregou a carta. Então ele se questionou se ele havia passado, e então obteve um ', ganhou)
console.log('para ele poder ir embora, mas antes de ir, agradeceu, e por incrivel que pareça, Fátima se transforma em Wilian Borner, e diz:')
console.log('Nunca ninguém chegou ao final. Parabéns!')

//Obs: Não jogo RPG. Me desculpe, a história não é muito boa kkkkkkkk