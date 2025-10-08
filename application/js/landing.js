// RoletaPro Vision - Landing Page
class LandingPage {
    constructor() {
        this.init();
    }

    init() {
        this.hideLoadingScreen();
        this.setupEventListeners();
        console.log('🎯 RoletaPro Vision inicializada!');
    }

    hideLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadingScreen = document.getElementById('loadingScreen');
                if (loadingScreen) {
                    loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 500);
                }
            }, 2000);
        });
    }

    setupEventListeners() {
        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
}

// 🎮 Demo Functions
function startApp() {
    showMessage('🚀 Iniciando RoletaPro Vision...', 'success');
    scrollToSection('demo');
}

function loadDemoApp() {
    const demoApp = document.getElementById('demoApp');
    if (!demoApp) return;

    demoApp.innerHTML = '''
        <div class="demo-loaded">
            <h3>🎯 Demo Carregada!</h3>
            <p>Sistema de previsão ativo</p>
            <button class="demo-btn" onclick="demoAddRandom()">🎲 Adicionar Número</button>
            <div class="demo-stats">
                <span>Números: <strong id="demoCount">0</strong></span>
            </div>
        </div>
    ''';

    showMessage('✅ Demo carregada com sucesso!', 'success');
}

function demoAddRandom() {
    const randomNumber = Math.floor(Math.random() * 37);
    const countElement = document.getElementById('demoCount');
    
    if (countElement) {
        const current = parseInt(countElement.textContent) || 0;
        countElement.textContent = current + 1;
    }
    
    showMessage(`✅ Número ${randomNumber} adicionado`, 'success');
}

// 🛠️ Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function showMessage(text, type = 'info') {
    // Cria toast notification simples
    const toast = document.createElement('div');
    toast.style.cssText = '''
        position: fixed;
        top: 100px;
        right: 20px;
        background: #1a1a1a;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        border-left: 4px solid #e74c3c;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    ''';
    
    toast.textContent = text;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 🚀 Inicialização
let landingPage;
document.addEventListener('DOMContentLoaded', () => {
    landingPage = new LandingPage();
});