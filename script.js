let cartas = [
  { nome: "Brasil", img: "img/brasil.png", ataque: 92, defesa: 85 },
  { nome: "França", img: "img/franca.png", ataque: 91, defesa: 86 },
  { nome: "Argentina", img: "img/argentina.png", ataque: 90, defesa: 84 },
  { nome: "Alemanha", img: "img/alemanha.png", ataque: 85, defesa: 88 }
];

let jogador, maquina;
let pontosJogador = 0;
let pontosMaquina = 0;

function sortearCarta() {
  let i = Math.floor(Math.random() * cartas.length);
  let j;

  do {
    j = Math.floor(Math.random() * cartas.length);
  } while (i === j);

  jogador = cartas[i];
  maquina = cartas[j];

  mostrarJogador();
  limparMaquina();
}

function mostrarJogador() {
  document.getElementById("nome-jogador").innerText = jogador.nome;
  document.getElementById("img-jogador").src = jogador.img;

  document.getElementById("stats-jogador").innerHTML = `
    <div class="stat" onclick="jogar('ataque')">⚔️ ${jogador.ataque}</div>
    <div class="stat" onclick="jogar('defesa')">🛡️ ${jogador.defesa}</div>
  `;
}

function limparMaquina() {
  document.getElementById("nome-maquina").innerText = "???";
  document.getElementById("img-maquina").src = "";
  document.getElementById("stats-maquina").innerHTML = "";
  document.getElementById("resultado").innerText = "";
}

function jogar(tipo) {
  revelarCarta();

  let res = "";

  if (jogador[tipo] > maquina[tipo]) {
    pontosJogador++;
    res = "🏆 Você venceu!";
  } else if (jogador[tipo] < maquina[tipo]) {
    pontosMaquina++;
    res = "❌ Você perdeu!";
  } else {
    res = "🤝 Empate!";
  }

  document.getElementById("resultado").innerText = res;
  atualizarPlacar();
  verificarFim();
}

function revelarCarta() {
  document.getElementById("nome-maquina").innerText = maquina.nome;
  document.getElementById("img-maquina").src = maquina.img;

  document.getElementById("stats-maquina").innerHTML = `
    <div class="stat">⚔️ ${maquina.ataque}</div>
    <div class="stat">🛡️ ${maquina.defesa}</div>
  `;
}

function atualizarPlacar() {
  document.getElementById("placar").innerText =
    `${pontosJogador} x ${pontosMaquina}`;
}

function verificarFim() {
  if (pontosJogador === 3) {
    alert("🏆 Você ganhou!");
    resetar();
  } else if (pontosMaquina === 3) {
    alert("💀 Você perdeu!");
    resetar();
  }
}

function resetar() {
  pontosJogador = 0;
  pontosMaquina = 0;
  atualizarPlacar();
  limparMaquina();
}