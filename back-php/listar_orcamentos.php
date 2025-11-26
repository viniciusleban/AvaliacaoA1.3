<?php

$con = new PDO("mysql:host=localhost;dbname=banco;charset=utf8", 
"root", ""); 

$sql = "SELECT codigo, data_lcto, servico, nome, email, telefone, endereco, cidade, uf, data_servico, observacoes, status
        FROM orcamentos
        order by codigo";
$qry = $con->prepare($sql);
$qry->execute();

$registros = $qry->fetchAll(PDO::FETCH_OBJ);
echo json_encode($registros);

//$nr = $qry->rowCount();
//echo $nr;