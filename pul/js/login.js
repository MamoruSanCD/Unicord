$(document).ready(() => {
    $("#Btn").click(() => {
        const username = $("#lg_login").val().trim();
        const password = $("#lg_pass").val().trim();

        if (username === "") {
            $("#msg_lg_login").text("Preencha o campo login");
            return;
        }

        if (password === "") {
            $("#msg_lg_pass").text("Cadê sua senha, raio de sol?");
            return;
        }

        $.ajax({
            url: "index.php",
            method: "POST",
            data: { username, password },
            success: (res) => {
                const data = JSON.parse(res);

                if (data.success) {
                    window.location.href = "homepage.php";
                } else {
                    $("#msg_lg_login").text(data.message).css('color', 'red');
                    $("#msg_lg_pass").text(data.message).css('color', 'red');
                }
            },
            error: () => {
                $("#msg_lg_login").text("Erro na conexão com o servidor");
                $("#msg_lg_pass").text("Erro na conexão com o servidor");
            }
        });
    });
});
