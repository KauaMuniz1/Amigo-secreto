let nomes = [];

function adicionarAmigo(){
      let amigo = document.getElementById('amigo').value;

      if(amigo == ''){
            alert("Por favor, insira um nome");
      }
      else{
            nomes.push(amigo);
            atualizarListaAmigos();
      }
      
      document.getElementById('amigo').value = '';

}

function atualizarListaAmigos(){
      let listaAmigos = document.getElementById('listaAmigos');

      listaAmigos.innerHTML = '';

      for(let i = 0; i <nomes.length; i++){
            const item = document.createElement("li");
            item.textContent = nomes[i];
            listaAmigos.appendChild(item);
      }
}

      function sortearAmigo(){
            if(nomes.length < 2){
                  alert("Numero de amigos insuficiente para a realização do jogo");
                  
                  return;
            }
            else{
                  let indiceAleatorio = Math.floor(Math.random() * nomes.length);

                  let amigoSorteado = nomes[indiceAleatorio];

                  let resultado = document.getElementById('resultado');

                  resultado.innerHTML = `<li> O amigo secreto sorteado é: ${amigoSorteado}</li>`;
            }
      }
