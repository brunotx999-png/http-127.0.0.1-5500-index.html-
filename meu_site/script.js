// Seleciona o botão pelo ID
const botao = document.getElementById("botao");

// Conjunto de mensagens de "bom dia"
const mensagens = [
    "Bom dia, Lu! Que hoje seja um dia cheio de conquistas!",
    "Bom dia, Lu! Que a alegria te acompanhe o dia inteiro!",
    "Bom dia, Lu! Aproveite cada momento de hoje!",
    "Bom dia, Lu! Que o sol ilumine seus caminhos e suas decisões!",
    "Bom dia, Lu! Que hoje seja tão incrível quanto você!"
];

// Adiciona um evento de clique ao botão
botao.addEventListener("click", function () {
    // Escolhe uma mensagem aleatória
    const mensagemAleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
    
    // Cria o conteúdo da nova aba
    const novaAba = window.open("", "_blank");
    novaAba.document.write(`
        <html lang="pt-BR">
        <head>
            <title>Mensagem de Bom Dia</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background-color: #f0f8ff;
                    text-align: center;
                }
                h1 {
                    font-size: 2rem;
                    color: #ff69b4;
                }
                img {
                    max-width: 300px;
                    margin-top: 20px;
                    border-radius: 10px;
                }
            </style>
        </head>
        <body>
            <div>
                <h1>${mensagemAleatoria}</h1>
                <img src="images/hello_kitty.gif" alt="Hello Kitty">
            </div>
        </body>
        </html>
    `);
});
