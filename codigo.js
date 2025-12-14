let btnMais = document.getElementById('btn_mais');
let btnMenos = document.getElementById('btn_menos');
let btnResetar = document.getElementById('btn_resetar');
let valor = document.getElementById('valor');
let contador = 0;


btnMais.addEventListener('click', function() {
    contador++
    valor.innerHTML = contador
})
btnMenos.addEventListener('click', function() {
    if(contador <= 0) {
  valor.innerHTML = 'Numero negativo';
} else{
        contador--
    valor.innerHTML = contador
}

})
btnResetar.addEventListener('click', function() {
    valor.innerHTML = contador = 0
})