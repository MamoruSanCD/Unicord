$(document).ready(function(){

    $(".info #YouTube, .info #Twitch, .info #Instagram").hide();

    $(".btn_Youtube").click(function(){
        $(".info #YouTube").toggle();
        $(".info #Twitch, .info #Instagram").hide();
    });

    $(".btn_Twitch").click(function(){
        $(".info #Twitch").toggle();
        $(".info #YouTube, .info #Instagram").hide();
    });

    $(".btn_Instagram").click(function(){
        $(".info #Instagram").toggle();
        $(".info #YouTube, .info #Twitch").hide();
    });

});

    // ==============================
    //     YouTube API
    // ==============================

    const API_KEY = "AIzaSyD0fLBLr74yjE1p6fFpVS-oZPlsACwmrWY";
    const CHANNEL_ID = "UCDctf4jZm986F8eq5HVRjdw";
    const LIMITE_DIAS_ATIVAS = 45;

    function diasEntre(data){
        const agora = new Date();
        const publicado = new Date(data);
        return (agora - publicado) / (1000 * 60 * 60 * 24);
    }

    function carregarPlayList(){
        $.get(
            "https://www.googleapis.com/youtube/v3/playlists",
            {
                part: 'snippet,contentDetails',
                maxResults: 20,
                channelId: CHANNEL_ID,
                key: API_KEY
            },
            function(data){
                data.items.forEach(playlist => {
                    pegarUltimoVideo(playlist);
                });
            }
        );
    }

    function pegarUltimoVideo(playlist){
        $.get(
            "https://www.googleapis.com/youtube/v3/playlistItems",
            {
                part: "snippet",
                playlistId: playlist.id,
                maxResults: 15,
                key: API_KEY
            },
            function(data){

                if (!data.items.length) return;

                const ordenados = data.items.sort((a, b) => {
                    return new Date(b.snippet.publishedAt) - new Date(a.snippet.publishedAt);
                });

                const ultimoVideo = ordenados[0].snippet;

                const dias = diasEntre(ultimoVideo.publishedAt);

                const card = `
                    <div class="serie" style="margin-bottom:15px">
                        <h4>${playlist.snippet.title}</h4>
                        <p>Último vídeo: ${ultimoVideo.title}</p>
                        <p>Postado há: ${Math.floor(dias)} dias</p>
                        <p><a href="https://www.youtube.com/playlist?list=${playlist.id}" target="_blank">Abrir playlist</a></p>
                    </div>
                `;

                if (dias <= LIMITE_DIAS_ATIVAS) {
                    $(".atuais").append(card);
                } else {
                    $(".finalizadas").append(card);
                }
            }
        );
    }

    carregarPlayList();
});
