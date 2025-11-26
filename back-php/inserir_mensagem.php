<?php

$nome = $_GET['nome'];
$email = $_GET['email'];
$mensagem = $_GET['mensagem'];

$con = new PDO("mysql:host=localhost;dbname=banco;charset=utf8", "root", ""); 
$con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$sql = "INSERT INTO mensagens (nome, email, mensagem) 
        VALUES (:nome, :email, :mensagem)";

$qry = $con->prepare($sql);

$qry->bindParam(":nome", $nome, PDO::PARAM_STR);
$qry->bindParam(":email", $email, PDO::PARAM_STR);
$qry->bindParam(":mensagem", $mensagem, PDO::PARAM_STR);
$qry->execute();

if ($qry->rowCount() > 0) {
    echo json_encode(['status' => 'sucesso', 'mensagem' => 'Mensagem de contato enviada com sucesso.']);
} else {
    echo json_encode(['status' => 'erro', 'mensagem' => 'Falha ao enviar mensagem de contato.']);
}

?>
