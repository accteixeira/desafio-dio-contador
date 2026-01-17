let nomeHeroi = "Gregory";
let xpHeroi = 999990;
let nivel = "";

const niveis = [
  { minXp: 0, maxXp: 1000, nome: "Ferro" },
  { minXp: 1001, maxXp: 2000, nome: "Bronze" },
  { minXp: 2001, maxXp: 5000, nome: "Prata" },
  { minXp: 5001, maxXp: 7000, nome: "Ouro" },
  { minXp: 7001, maxXp: 8000, nome: "Platina" },
  { minXp: 8001, maxXp: 9000, nome: "Ascendente" },
  { minXp: 9001, maxXp: 10000, nome: "Imortal" },
  { minXp: 10001, maxXp: Infinity, nome: "Radiante" }
];

for (let i = 0; i < niveis.length; i++) {
  if (xpHeroi >= niveis[i].minXp && xpHeroi <= niveis[i].maxXp) {
    nivel = niveis[i].nome;
    break;
  }
}

console.log(`O herói ${nomeHeroi} está no nível: ${nivel}`);