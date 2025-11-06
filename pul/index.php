<?php
session_start();

?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
<!--
    ====================================================================================
                                        Área de links da página
    ====================================================================================
-->
    <link rel="stylesheet" href="css/style.css">

    <!-- ⚙️ jQuery precisa vir antes do login.js -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="js/login.js"></script>

    <title>Unicord</title>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 id="ttl">UNICORD</h1>
            <h2>Uma comunidade sempre ligada</h2>
        </div>
        <div class="aside"></div>
        <div class="main">
            <form action="" method="post">
                <input type="text" id="lg_login" class="box_text" placeholder="Login">
                <p id="msg_lg_login"></p>

                <input type="password" id="lg_pass" class="box_text" placeholder="Senha">
                <p id="msg_lg_pass"></p>

                <input type="button" value="Logar" id="Btn" class="button">
            </form>
        </div>
        <div class="footer"></div>
    </div>
</body>
</html>
