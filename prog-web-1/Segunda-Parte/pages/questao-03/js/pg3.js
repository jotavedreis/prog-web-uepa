/*

  // Hello World na janela do HTML
  alert("Hello World! I'm on JS!")

*/


/*

  //Escrever o tamanho da Janela do Usuário
  document.writeln("A Altura do conteúdo da janela é: " + window.innerHeight + "px. <br/>");
  document.writeln("A Largura do conteúdo da janela é: " + window.innerWidth + "px. <br/>");

*/

/*

  //Escrever a URL da página
  alert(document.URL);
  alert(document.title);
  document.writeln("A URL desta página é: <br/>" + document.URL);

*/

/*

  //Testando Operadores
  var x = 5 + 5;
  var y = "5" + 5;

  document.writeln("X = 5 + 5 = " + x + "<br/>");
  document.writeln("Y = '5' + 5 = " + y + "<br/>");

*/

/*

  //Testanto laços de repetição
  for (let i = 0; i < 5; i++) {
    document.writeln("Hello World " + i + "! <br/>");
    alert("Hello World " + i + "!");
  }

*/

/*

  //Testando Arrays
  var VetorDeNumeros = [4, 1, 5, 2, 6];
  var soma = 0;
  var n = VetorDeNumeros.length;

  for (let i = 0; i < n; i++) {
    soma += VetorDeNumeros[i];
  }

  document.writeln("A soma dos números do Vetor é: " + soma);

*/

/*
  //Testando Arrays 2
  let pares = [2, 4, 6, 8];

  /*
  for (let i = 0; i < pares.length; i++) {
    console.log(pares[i]);
  }
  */

  /*
  for (let item of pares) {
    console.log(item);
  }
  */

  /*
  let soma = 0;
  pares.forEach(function (elemento)  {
  soma += elemento;
  });

  document.writeln(soma);
*/

/*

  //Testando Objects
  var carro = {
    modelo: "Fusca",
    ano: "1970",
    cor: "bege",
    "motor-hp": 65
  }

  console.log(carro.ano);
  console.log(carro["motor-hp"]);

*/

/*
  //Testando function
  function max(a, b) {
    if (a > b)
      return a;
    else
    return b;
  }

  let maior = max(2,5);

  document.writeln(maior)

*/

/*

  //function normal
  function calculaQuadrado(numero) {
    return numero * numero;
  }

  numero = 11;
  var result = calculaQuadrado(numero);

  document.writeln("O quadrado de 11 é: " + result + "<br/>");

  //function anonima
  var quadrado = function(numero2) {
    return numero2 * numero2;
  }

  numero2 = 22;
  document.writeln("O quadrado de 22 é: " + quadrado(numero2) + "<br/>");

*/

  //Atividade
  function SomarNumeros() {
    const numero1 = parseInt(window.prompt("Digite o primeiro Número:"), 10);
    const numero2 = parseInt(window.prompt("Digite o segundo Número:"), 10);

    const resultado = numero1 + numero2;

    window.alert("A soma é: " + resultado);
  }

  function SomarVariosNumeros() {
        let numeros = [];
        let entrada;

        do {
            entrada = window.prompt("Digite o número " + (numeros.length + 1) + ":\nEscreva 's' para sair.");

            if (entrada !== null && entrada.toLowerCase() !== 's') {
                const numero = parseFloat(entrada);
                if (!isNaN(numero)) {
                    numeros.push(numero);
                } else {
                    alert("Valor inválido. Digite um número.");
                }
            }
        } while (entrada !== null && entrada.toLowerCase() !== 's');

        const soma = numeros.reduce((acc, val) => acc + val, 0);
        alert(`Números digitados: ${numeros.join(', ')}\nSoma: ${soma}`);
        return { numeros, soma };
  }
