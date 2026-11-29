
const urlBackend = "http://localhost:3000"

const listaMusicas = document.getElementById("listaMusicas")

async function buscarMusicas() {
    try {
        const resposta = await fetch(urlBackend)
        const musicas = await resposta.json()

        listaMusicas.innerHTML = ""

        if (musicas.length === 0) {
            listaMusicas.innerHTML = "<p>Nenhuma música cadastrada ainda.</p>"
            return
        }

        musicas.forEach((musica) => {
            listaMusicas.innerHTML += `
                <article class="musica">
                    <h2>${musica.titulo}</h2>

                    <p class="artista">${musica.artista}</p>

                    <p class="detalhes">
                        ${musica.genero} | ${musica.ano} | ${musica.duracao} min
                    </p>

                    <div class="acoes">
                        <a class="editar" href="editar.html?id=${musica.id}">
                            Editar
                        </a>

                        <button class="apagar">Apagar</button>
                    </div>
                </article>
            `
        })
    } catch (erro) {
        listaMusicas.innerHTML = "<p>Não foi possível carregar as músicas.</p>"
        console.log(erro)
    }
}

buscarMusicas()
