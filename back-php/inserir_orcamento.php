<?php

$servico = $_GET['servico'];
$nome = $_GET['nome'];
$email = $_GET['email'];
$telefone = $_GET['telefone'];
$endereco = $_GET['endereco'];
$cidade = $_GET['cidade'];
$uf = $_GET['uf'];
$data_servico = $_GET['data_servico'];
$observacoes = $_GET['observacoes'];

$con = new PDO("mysql:host=localhost;dbname=banco;charset=utf8", "root", ""); 
$con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$sql = "INSERT INTO orcamentos (servico, nome, email, telefone, endereco, cidade, uf, data_servico, observacoes) 
        VALUES (:servico, :nome, :email, :telefone, :endereco, :cidade, :uf, :data_servico, :observacoes)";
        
$qry = $con->prepare($sql);

$qry->bindParam(":servico", $servico, PDO::PARAM_INT);
$qry->bindParam(":nome", $nome, PDO::PARAM_STR);
$qry->bindParam(":email", $email, PDO::PARAM_STR);
$qry->bindParam(":telefone", $telefone, PDO::PARAM_STR);
$qry->bindParam(":endereco", $endereco, PDO::PARAM_STR);
$qry->bindParam(":cidade", $cidade, PDO::PARAM_STR);
$qry->bindParam(":uf", $uf, PDO::PARAM_STR);
$qry->bindParam(":data_servico", $data_servico, PDO::PARAM_STR);
$qry->bindParam(":observacoes", $observacoes, PDO::PARAM_STR);
$qry->execute();

if ($qry->rowCount() > 0) {
    echo json_encode(['status' => 'sucesso', 'mensagem' => 'Orçamento salvo.']);
} else {
    echo json_encode(['status' => 'erro', 'mensagem' => 'Falha ao salvar.']);
}

?>