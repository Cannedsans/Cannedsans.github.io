const vermelho = "#f7768e"
const verde = "#9ece6a"
const azul = "#7aa2f7"
const borda = "#414868"

const canva = document.getElementById("canvas")
const ctx = canva.getContext("2d")

ctx.strokeStyle = borda
ctx.lineWidth = 4

// Proporção 3x4 (largura 3 : altura 4)
const altura = canva.height * 0.32 // ~115px em um canvas de 360px de altura
const largura = altura * (3 / 4)     // ~86px (proporção exata 3:4)

const margemTopo = ctx.lineWidth / 2 + 6
const margemBaixo = ctx.lineWidth / 2 + 6

const limiteSuperior = margemTopo
const limiteInferior = canva.height - altura - margemBaixo
const centroY = (limiteSuperior + limiteInferior) / 2
const amplitude = Math.max(0, (limiteInferior - limiteSuperior) / 2)

const cores = [vermelho, azul, verde]
const quantidade = cores.length
const espacamento = (canva.width - quantidade * largura) / (quantidade + 1)

const velocidadeAngular = 0.02
const defasagem = 0.8
let tempo = 0

function desenhar() {
  ctx.clearRect(0, 0, canva.width, canva.height)

  for (let indice = 0; indice < quantidade; indice++) {
    const x = espacamento + indice * (largura + espacamento)
    const y = centroY + amplitude * Math.sin(tempo + indice * defasagem)

    ctx.fillStyle = cores[indice]
    ctx.fillRect(x, y, largura, altura)
    ctx.strokeRect(x, y, largura, altura)
  }

  tempo += velocidadeAngular
  requestAnimationFrame(desenhar)
}

desenhar()