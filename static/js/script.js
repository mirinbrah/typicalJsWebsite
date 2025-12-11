const burger = document.getElementById('burger');
const navList = document.getElementById('nav-list');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const modalBtn = document.getElementById('open-modal-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');
const modalActionBtn = document.getElementById('modal-action-btn');

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const actionBtns = document.querySelectorAll('.action-btn');

burger.addEventListener('click', () => {
    navList.classList.toggle('show');
});

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    themeToggle.textContent = body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

modalBtn.addEventListener('click', () => {
    modalOverlay.classList.add('open');
});

const hideModal = () => {
    modalOverlay.classList.remove('open');
};

closeModal.addEventListener('click', hideModal);
modalActionBtn.addEventListener('click', hideModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        hideModal();
    }
});

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

actionBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        alert(`Клик по кнопке в карточке номер ${index + 1}`);
    });
});