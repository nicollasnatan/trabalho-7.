document.getElementById("btnCriar").addEventListener("click", function (){
    const titulo = document.getElementById("titulo").value;
    const conteudo = document.getElementById("conteudo").value;

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "Application/json"
        },
        body: JSON.stringify ({
            title: titulo,
            body: conteudo,
            userId: 1
        })
    })
    .then(res => res.json())
    .then(novoPost => {
        const jsonApiFormat = {
            data: {
                type:"posts",
                id: novoPost.id,
                attributes: {
                    title: novoPost.title,
                    body: novoPost.body
                },
                relationships: {
                    author: {
                        data: {
                            type: "users",
                            id: novoPost.userId
                        }
                    }
                }
            }
        };

        document.getElementById("saida").textContent =
        JSON.stringify(jsonApiFormat, null, 4);
    })
    .catch(erro => {
        console.log("Erro:", erro);
    });

});
