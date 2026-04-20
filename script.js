let listaCarros = [
    {
        "nome": "Civic",
        "img": "img/civic.jpg",
        "descricao": "Sedã japonês conhecido pela sua confiabilidade e design moderno."
    },
    {
        "nome": "Mustang",
        "img": "img/mustang.jpg",
        "descricao": "Um muscle car americano clássico com motor potente e ronco inconfundível."
    },
    {
        "nome": "Porsche 911",
        "img": "img/porsche911.jpg",
        "descricao": "Referência em engenharia alemã e performance esportiva nas pistas."
    },
    {
        "nome": "Fusca",
        "img": "img/fusca.jpg",
        "descricao": "O ícone histórico da Volkswagen, amado por colecionadores no mundo todo."
    },
    {
        "nome": "Tesla Model 3",
        "img": "img/tesla.jpg",
        "descricao": "Carro elétrico tecnológico com foco em autonomia e aceleração rápida."
    },
    {
        "nome": "Hilux",
        "img": "img/hilux.jpg",
        "descricao": "Picape robusta feita para encarar qualquer terreno com força e durabilidade."
    }
]

listaCarros.map((carro, posicao) => {
    let cardCarro = document.getElementById("cards")
    cardCarro.innerHTML += `
    <div class="col-md-4">
            <div class="card m-2">
                <img src="${carro.img}" class="card-img-top" alt="...">
                <div class="card-body">
                        <h5 class="card-title">${carro.nome}</h5>
                        <a href="#" class="btn btn-secondary" onclick = "zoomImg(${posicao})"><i class="bi bi-zoom-in"></i></a>
                </div>
            </div>
    </div>
    `
});

function zoomImg(posicao){
    let carroSelecionado = listaCarros[posicao];
    document.getElementById("nomeCarro").innerHTML = carroSelecionado.nome;
    document.getElementById("descModal").innerHTML = carroSelecionado.descricao;
    document.getElementById("imgModal").src = carroSelecionado.img;

    new bootstrap.Modal('#zoomImg').show();
}

function alterarTemaSite(){ // Query selector substitui o get. usar # ou .
    let tema = document.querySelector("html").getAttribute("data-bs-theme");
    if(tema === "dark"){
        document.querySelector("html").setAttribute("data-bs-theme", "light");
        document.querySelector("#alterarTemaSite").innerHTML = `<i class="bi bi-moon-fill"></i>`;
    }
    else{
        document.querySelector("html").setAttribute("data-bs-theme", "dark");
        document.querySelector("#alterarTemaSite").innerHTML = `<i class="bi bi-brightness-high-fill"></i>`;
    }
}