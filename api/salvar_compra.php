<?php
$arq = "../dados/compras.csv";
if (!file_exists($arq)) {
  file_put_contents($arq, "Placa,Modelo,Ano,Valor,Endereco,Telefone,Data,Obs\n");
}
$linha = implode(",", [
  $_POST['placa'], $_POST['modelo'], $_POST['ano'],
  $_POST['valor'], $_POST['endereco'], $_POST['telefone'],
  date('Y-m-d'), $_POST['obs']
]);
file_put_contents($arq, $linha."\n", FILE_APPEND);

