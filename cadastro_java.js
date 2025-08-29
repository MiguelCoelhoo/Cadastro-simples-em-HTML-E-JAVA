function processarDados() {
       var nome = document.getElementById('nome').value;
       var sobrenome = document.getElementById('sobrenome').value;
       var endereco = document.getElementById('endereco').value;
       var idade = document.getElementById('idade').value;

       var cadastro = [nome, sobrenome, endereco, idade];
       var resultado = document.getElementById('resultado');
       resultado.innerHTML = '<h3>Dados Cadastrados: <h3>';

       for(var i = 0; i < cadastro.length; i++) {
              resultado.innerHTML += cadastro[i] + '<br>'
       }
       return false
}