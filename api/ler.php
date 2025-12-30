<?php
$arquivo = "dados.csv";
$dados = [];

if (($handle = fopen($arquivo, "r")) !== false) {
    $header = fgetcsv($handle, 0, ";"); // pula cabeçalho

    while (($linha = fgetcsv($handle, 0, ";")) !== false) {
        $dados[] = [
            "tipo" => $linha[0],
            "placa" => $linha[1],
            "modelo" => $linha[2],
            "ano" => $linha[3],
            "valor" => $linha[4],
            "endereco" => $linha[5],
            "telefone" => $linha[6],
            "data" => $linha[7],
            "obs" => $linha[8]
        ];
    }
    fclose($handle);
}

echo json_encode($dados);
