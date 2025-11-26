<?php

$codigo = $_GET['codigo'];

$con = new PDO("mysql:host=localhost;dbname=banco;charset=utf8", "root", ""); 
$con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$sql = "UPDATE mensagens
        SET status = 1
        WHERE codigo = :codigo";

$qry = $con->prepare($sql);

$qry->bindParam(":codigo", $codigo, PDO::PARAM_INT);
$qry->execute();

if ($qry->rowCount() > 0) {
    echo json_encode(['status' => 'sucesso', 'mensagem' => 'Mensagem atualizada para respondida.']);
} else {
    echo json_encode(['status' => 'erro', 'mensagem' => 'Falha ao atualizar status da mensagem.']);
}

?>