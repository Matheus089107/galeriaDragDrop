// Seleção dos elementos principais
const draggables = document.querySelectorAll('.draggable');
const dropzone = document.getElementById('favorites-zone');
const counterSpan = document.getElementById('counter');

// --- 1. Configurar Eventos nas Imagens da Galeria ---
draggables.forEach(img => {
    img.addEventListener('dragstart', dragStart);
});

function dragStart(e) {
    // Armazena a URL da imagem (src) no objeto dataTransfer
    // 'text/plain' é o formato padrão para strings
    e.dataTransfer.setData('text/plain', e.target.src);
    
    // Efeito visual opcional: muda opacidade ao arrastar
    e.target.style.opacity = '0.5';
    
    // Reseta a opacidade logo após soltar (pequeno timeout para garantir visual)
    setTimeout(() => {
        e.target.style.opacity = '1';
    }, 0);
}

// --- 2. Configurar Eventos na Dropzone (Favoritos) ---

// O evento 'dragover' é disparado continuamente enquanto arrastamos sobre a zona
dropzone.addEventListener('dragover', (e) => {
    e.preventDefault(); // Necessário para permitir o 'drop'
    dropzone.classList.add('dragover'); // Adiciona estilo visual
});

// O evento 'dragleave' ocorre quando saímos da zona sem soltar
dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover'); // Remove estilo visual
});

// O evento 'drop' ocorre quando soltamos o elemento
dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover'); // Limpa o estilo de destaque

    // Recupera a URL da imagem que foi salva no dragStart
    const imgSrc = e.dataTransfer.getData('text/plain');

    // Chama função para adicionar aos favoritos
    addToFavorites(imgSrc);
});

// --- 3. Lógica de Adicionar e Remover ---

function addToFavorites(src) {
    // Verificação de Duplicidade:
    // Seleciona todas as imagens já existentes nos favoritos
    const existingImages = dropzone.querySelectorAll('img');
    
    // Verifica se alguma delas tem o mesmo src
    for (let img of existingImages) {
        if (img.src === src) {
            alert('Esta imagem já está nos seus favoritos!');
            return; // Interrompe a função, não adiciona nada
        }
    }

    // Criação do novo elemento
    const newImg = document.createElement('img');
    newImg.src = src;
    newImg.alt = "Imagem Favorita";
    
    // Adiciona evento de clique para remover (conforme solicitado)
    newImg.addEventListener('click', removeFromFavorites);

    // Adiciona ao DOM
    dropzone.appendChild(newImg);

    updateCounter();
}

function removeFromFavorites(e) {
    // 'e.target' é o elemento que foi clicado
    const imgToRemove = e.target;
    
    // Remove do DOM
    imgToRemove.remove();
    
    updateCounter();
}

// --- 4. Bônus: Contador ---
function updateCounter() {
    const count = dropzone.children.length;
    counterSpan.innerText = `(${count})`;
}