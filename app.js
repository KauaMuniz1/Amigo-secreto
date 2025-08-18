//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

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