function resultJogo(qtVitoria,qtDerrota){
let calc = qtVitoria - qtDerrota
  
  if (qtVitoria <= 10){
    console.log("Está no nível: Ferro")
  }else if ((qtVitoria >= 11) || (qtVitoria == 20)){
    console.log("Está no nível: Bronze")
  }else if ((qtVitoria == 21) || (qtVitoria <= 50)){
    console.log("Está no nível: Prata")
  }else if ((qtVitoria >= 51) || (qtVitoria == 80)){
    console.log("Está no nível: Ouro")
  }else if ((qtVitoria >= 81) || (qtVitoria == 90)){
    console.log("Está no nível: Diamante")
  }else if ((qtVitoria >= 91) || (qtVitoria == 100)){
    console.log("Está no nível: Lendario")
  }else{
    console.log("Está no nível: Imortal")
  }
  return calc
}

let result = resultJogo(21,0)
console.log("O herói tem saldo de: " + result + " vitória!!!")
