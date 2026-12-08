const messaggio = document.getElementById('messaggio');
const pulsante = document.getElementById('btn-saluta');

pulsante.addEventListener('click', () => {
    messaggio.textContent = 'Interattività JavaScript attiva!';
});