// CONFIGURACIÓN
let wizards = [];
const MAX_WIZARDS = 20;

// Referencias al DOM
const nameInput = document.getElementById('name-input');
const addBtn = document.getElementById('add-btn');
const listContainer = document.getElementById('participants-list');
const countDisplay = document.getElementById('current-count');
const sortBtn = document.getElementById('sort-btn');
const modal = document.getElementById('winner-modal');
const winnerText = document.getElementById('winner-name');
const quill = document.getElementById('magic-quill');
const closeModal = document.getElementById('close-modal');

// Sonidos
const soundSpell = document.getElementById('sound-spell');
const soundWrite = document.getElementById('sound-write');
const soundWin = document.getElementById('sound-win');

// 1. AÑADIR MAGO
function addWizard() {
    const name = nameInput.value.trim();
    if (!name) return;
    
    if (wizards.length >= MAX_WIZARDS) {
        alert("¡El cáliz está lleno! (Máx 20)");
        return;
    }

    wizards.push(name);
    renderScrolls();
    nameInput.value = '';
    nameInput.focus();
}

// 2. DIBUJAR PERGAMINOS
function renderScrolls() {
    listContainer.innerHTML = '';
    wizards.forEach((name, index) => {
        const scroll = document.createElement('div');
        scroll.className = 'scroll-item';
        scroll.innerHTML = `${name} <i class="fas fa-times" onclick="removeWizard(${index})" style="cursor:pointer; font-size:0.8rem; opacity:0.6;"></i>`;
        listContainer.appendChild(scroll);
    });
    countDisplay.innerText = wizards.length;
}

// 3. ELIMINAR MAGO
window.removeWizard = function(index) {
    wizards.splice(index, 1);
    renderScrolls();
}

// 4. LANZAR HECHIZO (SORTEO)
sortBtn.addEventListener('click', () => {
    if (wizards.length < 1) return;

    // Efectos de inicio
    listContainer.classList.add('shuffling'); // Torbellino
    soundSpell.currentTime = 0;
    soundSpell.play();
    sortBtn.disabled = true;

    // Esperar 2.5 segundos de "magia"
    setTimeout(() => {
        listContainer.classList.remove('shuffling');
        const winnerIndex = Math.floor(Math.random() * wizards.length);
        const winnerName = wizards[winnerIndex];
        revealWinner(winnerName);
        sortBtn.disabled = false;
    }, 2500);
});

// 5. REVELAR GANADOR (EFECTO PLUMA)
function revealWinner(name) {
    modal.classList.add('visible');
    winnerText.innerText = ""; // Limpiar texto anterior
    
    soundWrite.currentTime = 0;
    soundWrite.play();

    // Efecto de escribir letra por letra
    let i = 0;
    const speed = 150; // Velocidad de escritura

    function typeWriter() {
        if (i < name.length) {
            winnerText.innerHTML += name.charAt(i);
            
            // Mover la pluma un poco con cada letra
            quill.style.transform = `translateX(${i * 5}px) rotate(${15 + (i % 2 === 0 ? 5 : -5)}deg)`;
            
            i++;
            setTimeout(typeWriter, speed);
        } else {
            // Fin de escritura
            soundWrite.pause();
            soundWin.play();
            quill.style.transform = `translate(0, -50px) rotate(0deg)`; // Pluma se aparta
        }
    }
    typeWriter();
}

// CERRAR MODAL
closeModal.addEventListener('click', () => {
    modal.classList.remove('visible');
});

// Evento Enter
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWizard();
});

addBtn.addEventListener('click', addWizard);