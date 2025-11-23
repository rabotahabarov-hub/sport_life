// Функция плавной прокрутки
function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        console.log(`🎯 Прокрутка к разделу: ${targetId}`);
    }
}

// Обработчики для навигации
document.querySelectorAll('nav a:not(.dropbtn)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        smoothScrollTo(targetId);
    });
});

// Функция поиска в выпадающих меню
function setupSearch() {
    document.querySelectorAll('.search-input').forEach(searchInput => {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const dropdown = this.closest('.dropdown-content');
            const items = dropdown.querySelectorAll('a:not(.search-input)');
            
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Закрытие выпадающих меню при клике вне их
document.addEventListener('click', function(e) {
    if (!e.target.matches('.dropbtn')) {
        const dropdowns = document.querySelectorAll('.dropdown-content');
        dropdowns.forEach(dropdown => {
            if (dropdown.style.display === 'block') {
                dropdown.style.display = 'none';
            }
        });
    }
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Дропдаун меню инициализировано');
    setupSearch();
    
    // Индикатор загрузки
    const loadingIndicator = document.createElement('div');
    loadingIndicator.style.cssText = `
        position: fixed;
        top: 10px;
        right: 10px;
        background: var(--terminal-green);
        color: white;
        padding: 5px 10px;
        border-radius: 3px;
        font-family: monospace;
        z-index: 10000;
    `;
    loadingIndicator.textContent = '🐧 МЕНЮ АКТИВНО';
    document.body.appendChild(loadingIndicator);
    
    setTimeout(() => {
        loadingIndicator.style.opacity = '0';
        setTimeout(() => loadingIndicator.remove(), 1000);
    }, 3000);
});

// Linux-утилиты для демонстрации
const LinuxUtils = {
    terminal: {
        ls: function() {
            return ['index.html', 'style.css', 'script.js', 'images/'];
        }
    }
};