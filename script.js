// Lista inicial de nomes
let nomes = [];
let opcao = "";

while (opcao !== "6") {
  opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Adicionar nome\n" +
    "2 - Filtrar nomes por letra inicial\n" +
    "3 - Buscar um nome específico\n" +
    "4 - Transformar nomes em maiúsculas\n" +
    "5 - Verificar se todos têm mais de 3 caracteres\n" +
    "6 - Sair"
  );

  switch (opcao) {
    case "1": // Adicionar nome
      let novoNome = prompt("Digite o nome para adicionar:");
      nomes.push(novoNome);
      console.log("Lista atualizada:", nomes);
      break;

    case "2": // Filtrar nomes
      let letra = prompt("Digite a letra inicial para filtrar:");
      let filtrados = nomes.filter(nome => nome.toLowerCase().startsWith(letra.toLowerCase()));
      console.log("Nomes filtrados:", filtrados);
      break;

    case "3": // Buscar nome
      let busca = prompt("Digite o nome para buscar:");
      let encontrado = nomes.find(nome => nome.toLowerCase() === busca.toLowerCase());
      if (encontrado) {
        console.log("Nome encontrado:", encontrado);
      } else {
        console.log("Nome não encontrado.");
      }
      break;

    case "4": // Transformar em maiúsculas
      let maiusculos = nomes.map(nome => nome.toUpperCase());
      console.log("Nomes em maiúsculas:", maiusculos);
      break;

    case "5": // Verificar condição
      let todosMaiorQue3 = nomes.every(nome => nome.length > 3);
      console.log("Todos os nomes têm mais de 3 caracteres?", todosMaiorQue3);
      break;

    case "6": // Sair
      console.log("Programa encerrado.");
      break;

    default:
      console.log("Opção inválida. Tente novamente.");
  }
}
