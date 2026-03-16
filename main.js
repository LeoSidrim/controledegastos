const matrizGastos = [
  ["Alimentação", 0],
  ["Transporte", 0],
  ["Lazer", 0],
  ["Outros", 0],
  ["Total", 0],
];

/* Arrow Functions */
/* Utilitárias */
const obterElemento = (id) => document.getElementById(id);
const valorNegativo = (valor) => valor < 0;
const somaValor = (total, valor) => total + valor;
const limparCampos = () => (obterElemento("valor").value = "");
const formataMoeda = (valor) => valor.toFixed(2).replace(".", ",");

/* Funções para obter valores */
const obterValor = () => parseFloat(obterElemento("valor").value);
const obterCategoriaInformada = () => obterElemento("categoria").value;

/* Obter categoria da matriz */
const obterCategoria = (matriz, nomeCategoria) => {
  return matriz.find((item) => item[0] === nomeCategoria);
};

/* Atualiza valores da matriz */
const atualizarValorCategoria = (categoria, valor) => {
  return (categoria[1] = somaValor(categoria[1], valor));
};

const atualizarInterface = () => {
  matrizGastos.forEach(([nome, valor]) => {
    const elemento = obterElemento(nome);
    elemento.textContent = `${nome} : R$ ${formataMoeda(valor)}`;
  });
};

/* Função Botão */
function adicionarGasto() {
  const valorInformado = obterValor();
  const categoriaSelecionada = obterCategoriaInformada();

  if (valorNegativo(valorInformado)) {
    alert("Valor inválido. O valor não pode ser negativo");
    return;
  }
  const categoria = obterCategoria(matrizGastos, categoriaSelecionada);
  const total = obterCategoria(matrizGastos, "Total");

  atualizarValorCategoria(categoria, valorInformado);
  atualizarValorCategoria(total, valorInformado);
  atualizarInterface();
  limparCampos();
}
