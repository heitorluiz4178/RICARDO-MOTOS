let compras = 0;
let vendas = 0;
let linhaEditando = null;

function salvar(tipo) {
  const dados = {
    tipo,
    placa: document.getElementById(tipo + "Placa").value,
    modelo: document.getElementById(tipo + "Modelo").value,
    ano: document.getElementById(tipo + "Ano").value,
    valor: document.getElementById(tipo + "Valor").value,
    endereco: document.getElementById(tipo + "Endereco").value,
    telefone: document.getElementById(tipo + "Telefone").value,
    data: document.getElementById(tipo + "Data").value,
    obs: document.getElementById(tipo + "Obs").value
  };

  if (!dados.placa || !dados.valor) {
    alert("Placa e valor são obrigatórios");
    return;
  }

  fetch("salvar.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(dados)
  });

  adicionarNaTabela(dados);
  document.getElementById(tipo + "Form").reset();
}

function adicionarNaTabela(d) {
  const tr = document.createElement("tr");
  tr.classList.add(d.tipo); // compra ou venda

  tr.innerHTML = `
    <td>${d.tipo}</td>
    <td>${d.placa}</td>
    <td>${d.modelo}</td>
    <td>${d.ano}</td>
    <td>${d.valor}</td>
    <td>${d.endereco}</td>
    <td>${d.telefone}</td>
    <td>${d.data}</td>
    <td>${d.obs}</td>
    <td>
      <button type="button" onclick="editar(this)">Editar</button>
      <button type="button" onclick="excluir(this)">Excluir</button>
    </td>
  `;

  document.getElementById("tabelaDados").appendChild(tr);

  if (d.tipo === "compra") compras++;
  if (d.tipo === "venda") vendas++;

  document.getElementById("totalCompras").innerText = compras;
  document.getElementById("totalVendas").innerText = vendas;
}

function excluir(btn) {
  const linha = btn.parentElement.parentElement;
  const tipo = linha.children[0].innerText;

  if (tipo === "compra") compras--;
  if (tipo === "venda") vendas--;

  document.getElementById("totalCompras").innerText = Math.max(compras, 0);
  document.getElementById("totalVendas").innerText = Math.max(vendas, 0);

  linha.remove();
}

/* ===== EDITAR COMPLETO ===== */

function editar(btn) {
  linhaEditando = btn.parentElement.parentElement;

  document.getElementById("editPlaca").value = linhaEditando.children[1].innerText;
  document.getElementById("editModelo").value = linhaEditando.children[2].innerText;
  document.getElementById("editAno").value = linhaEditando.children[3].innerText;
  document.getElementById("editValor").value = linhaEditando.children[4].innerText;
  document.getElementById("editEndereco").value = linhaEditando.children[5].innerText;
  document.getElementById("editTelefone").value = linhaEditando.children[6].innerText;
  document.getElementById("editData").value = linhaEditando.children[7].innerText;
  document.getElementById("editObs").value = linhaEditando.children[8].innerText;

  document.getElementById("modal").style.display = "flex";
}

function salvarEdicao() {
  linhaEditando.children[1].innerText = document.getElementById("editPlaca").value;
  linhaEditando.children[2].innerText = document.getElementById("editModelo").value;
  linhaEditando.children[3].innerText = document.getElementById("editAno").value;
  linhaEditando.children[4].innerText = document.getElementById("editValor").value;
  linhaEditando.children[5].innerText = document.getElementById("editEndereco").value;
  linhaEditando.children[6].innerText = document.getElementById("editTelefone").value;
  linhaEditando.children[7].innerText = document.getElementById("editData").value;
  linhaEditando.children[8].innerText = document.getElementById("editObs").value;

  fecharModal();
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

function filtrarTabela() {
  const texto = document.getElementById("busca").value.toLowerCase();
  const linhas = document.querySelectorAll("#tabelaDados tr");

  linhas.forEach(linha => {
    const placa = linha.children[1].innerText.toLowerCase();
    const modelo = linha.children[2].innerText.toLowerCase();
    const tipo = linha.children[0].innerText.toLowerCase();

    if (
      placa.includes(texto) ||
      modelo.includes(texto) ||
      tipo.includes(texto)
    ) {
      linha.style.display = "";
    } else {
      linha.style.display = "none";
    }
  });
}

window.onload = carregarDados;

function carregarDados() {
  fetch("ler.php")
    .then(res => res.json())
    .then(dados => {
      dados.forEach(d => {
        adicionarNaTabela(d);
      });
    });
}
