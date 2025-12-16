// 1. Переключение темы
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') 
        ? 'Переключить на светлую тему' 
        : 'Переключить на тёмную тему';
});

// 2. Фильтрация проектов
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Убрать active у всех
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 3. Таблица: данные и интерактив
const tableBody = document.querySelector('#projects-table tbody');
const addRowBtn = document.getElementById('add-row');
const highlightBtn = document.getElementById('highlight-latest');
const searchInput = document.getElementById('search');

let rowCounter = 6; // Начальное количество строк + 1

const projectsData = [
    { id: 1, name: "Интерактивная галерея", tech: "JavaScript", status: "Завершен", year: "2024" },
    { id: 2, name: "Адаптивный лендинг", tech: "HTML/CSS", status: "Завершен", year: "2023" },
    { id: 3, name: "SPA на React", tech: "React", status: "В процессе", year: "2024" },
    { id: 4, name: "Онлайн-калькулятор", tech: "JavaScript", status: "Завершен", year: "2023" },
    { id: 5, name: "Игра на Canvas", tech: "JavaScript", status: "Завершен", year: "2022" },
    { id: 6, name: "Блог на Node.js", tech: "Node.js", status: "Планируется", year: "2025" }
];

function renderTable(data) {
    tableBody.innerHTML = '';
    data.forEach((project, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${project.id}</td>
            <td>${project.name}</td>
            <td>${project.tech}</td>
            <td>${project.status}</td>
            <td>${project.year}</td>
            <td>
                <button class="delete-btn btn-small">Удалить</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    attachDeleteEvents();
}

function attachDeleteEvents() {
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('tr').remove();
        });
    });
}

// Добавить строку
addRowBtn.addEventListener('click', () => {
    rowCounter++;
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${rowCounter}</td>
        <td>Новый проект ${rowCounter}</td>
        <td>JavaScript</td>
        <td>Новый</td>
        <td>2024</td>
        <td><button class="delete-btn btn-small">Удалить</button></td>
    `;
    tableBody.appendChild(newRow);
    attachDeleteEvents();
});

// Выделить последнюю строку
highlightBtn.addEventListener('click', () => {
    document.querySelectorAll('#projects-table tr.highlight').forEach(row => {
        row.classList.remove('highlight');
    });
    const lastRow = tableBody.lastElementChild;
    if (lastRow) {
        lastRow.classList.add('highlight');
    }
});

// Поиск
searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const rows = tableBody.querySelectorAll('tr');
    rows.forEach(row => {
        const name = row.cells[1].textContent.toLowerCase();
        row.style.display = name.includes(query) ? '' : 'none';
    });
});

// 4. Форма обратной связи
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    formMessage.textContent = "Сообщение отправлено (имитация)!";
    formMessage.style.color = "green";
    this.reset();
    setTimeout(() => {
        formMessage.textContent = "";
    }, 3000);
});

// 5. Hover для строк таблицы
tableBody.addEventListener('mouseover', function(e) {
    if (e.target.tagName === 'TD') {
        e.target.parentElement.style.backgroundColor = '#f0f8ff';
    }
});

tableBody.addEventListener('mouseout', function(e) {
    if (e.target.tagName === 'TD') {
        e.target.parentElement.style.backgroundColor = '';
    }
});

// Инициализация
renderTable(projectsData);