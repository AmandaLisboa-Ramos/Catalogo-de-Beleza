const itens = [
    { id: 1, nome: "Máscara Capilar Hidratação Profunda", categoria: "cabelo", descricao: "Máscara de tratamento intensivo para cabelos ressecados e quebradiços.", preco: "R$ 89,90", imagem: "https://www.drogasil.com.br/_next/image?url=https%3A%2F%2Fproduct-data.raiadrogasil.io%2Fimages%2F3557432.webp&w=3840&q=40" },
    { id: 2, nome: "Óleo Reparador de Pontas", categoria: "cabelo", descricao: "Sérum finalizador com óleo de argan e proteção térmica.", preco: "R$ 45,50", imagem: "https://www.drogaraia.com.br/_next/image?url=https%3A%2F%2Fproduct-data.raiadrogasil.io%2Fimages%2F16191406.webp&w=3840&q=40" },
    { id: 3, nome: "Blush Pêssego Radiante", categoria: "maquiagem", descricao: "Blush em pó compacto com acabamento aveludado e natural.", preco: "R$ 65,00", imagem: "https://odorata.com.br/wp-content/uploads/2022/08/Blush-Pessego-Viva-Luxo-6g-1.png" },
    { id: 4, nome: "Paleta de Sombras Neutras", categoria: "maquiagem", descricao: "Paleta com 12 cores versáteis de alta pigmentação para o dia a dia.", preco: "R$ 130,00", imagem: "https://images.tcdn.com.br/img/img_prod/1055762/paleta_de_sombras_neutrals_not_so_basic_12g_258_1_fd445158855ca76a860a6d4d0758568d.jpg" },
    { id: 5, nome: "Perfume Floral Elegance", categoria: "perfumes", descricao: "Fragrância feminina marcante com notas de jasmim e rosas.", preco: "R$ 320,00", imagem: "https://acdn-us.mitiendanube.com/stores/001/448/605/products/perfumes3-flora1-a1-5cc2108c5a75329da216220507088200-480-0.webp" },
    { id: 6, nome: "Body Splash Vanilla", categoria: "perfumes", descricao: "Colônia refrescante corporal com suave aroma de baunilha doce.", preco: "R$ 75,00", imagem: "https://wepink.vtexassets.com/arquivos/ids/162972/Body-Splash-Vanilla-Hug-Desodorante-Colonia-200ml_2.webp?v=638992393502970000" }
];

const listaItensElemento = document.getElementById('itemList');
const filtroCategoria = document.getElementById('categoria');

const modal = document.getElementById('itemModal');
const modalImagem = document.getElementById('modalImage');
const modalNome = document.getElementById('modalNome');
const modalCategoria = document.getElementById('modalCategoria');
const modalPreco = document.getElementById('modalPreco');
const modalDescricao = document.getElementById('modalDescricao');

function obterNomeCategoria(valorCategoria) {
    switch (valorCategoria) {
        case 'cabelo': return 'Cabelo';
        case 'maquiagem': return 'Maquiagem';
        case 'perfumes': return 'Perfumes';
        default: return valorCategoria;
    }
}

function renderizarItens(itensParaRenderizar) {
    listaItensElemento.innerHTML = '';

    if (itensParaRenderizar.length === 0) {
        listaItensElemento.innerHTML = '<p>Nenhum item encontrado nesta categoria.</p>';
        return;
    }

    itensParaRenderizar.forEach(item => {
        const nomeCategoria = obterNomeCategoria(item.categoria);

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('item');

        itemDiv.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}" class="item-image">
            <div class="item-content">
                <span class="item-nome">${item.nome}</span>
                <span class="item-categoria">${nomeCategoria}</span>
                <button class="view-details" onclick="mostrarDetalhes(${item.id})">Ver detalhes</button>
            </div>
        `;

        listaItensElemento.appendChild(itemDiv);
    });
}

function mostrarDetalhes(idItem) {
    const item = itens.find(i => i.id === idItem);
    if (item) {
        modalImagem.src = item.imagem;
        modalNome.textContent = item.nome;
        modalCategoria.textContent = obterNomeCategoria(item.categoria);
        modalPreco.textContent = item.preco;
        modalDescricao.textContent = item.descricao;

        modal.classList.add('show');
    }
}

function fecharModal() {
    modal.classList.remove('show');
}

window.onclick = function (evento) {
    if (evento.target === modal) {
        fecharModal();
    }
}

function filtrarItens() {
    const categoriaSelecionada = filtroCategoria.value;

    if (categoriaSelecionada === 'todas') {
        renderizarItens(itens);
    } else {
        const itensFiltrados = itens.filter(item => item.categoria === categoriaSelecionada);
        renderizarItens(itensFiltrados);
    }
}

filtroCategoria.addEventListener('change', filtrarItens);

renderizarItens(itens);
