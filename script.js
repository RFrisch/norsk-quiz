// Quiz Configuration
const CATEGORIES_PER_PAGE = 6;
const QUESTIONS_PER_CATEGORY = 10;

// State
let currentPage = 0;
let selectedQuestions = {};

// DOM Elements
const categoriesContainer = document.getElementById('categories-container');
const categoryNav = document.getElementById('categoryNav');
const refreshAllBtn = document.getElementById('refreshAll');
const showAllAnswersBtn = document.getElementById('showAllAnswers');
const hideAllAnswersBtn = document.getElementById('hideAllAnswers');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageInfo = document.getElementById('pageInfo');

// Utility Functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getRandomQuestions(questions, count) {
    const shuffled = shuffleArray(questions);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Initialize selected questions for all categories
function initializeQuestions() {
    quizData.categories.forEach(category => {
        selectedQuestions[category.id] = getRandomQuestions(category.questions, QUESTIONS_PER_CATEGORY);
    });
}

// Get total pages
function getTotalPages() {
    return Math.ceil(quizData.categories.length / CATEGORIES_PER_PAGE);
}

// Get categories for current page
function getCurrentPageCategories() {
    const start = currentPage * CATEGORIES_PER_PAGE;
    const end = start + CATEGORIES_PER_PAGE;
    return quizData.categories.slice(start, end);
}

// Render category navigation
function renderCategoryNav() {
    const totalPages = getTotalPages();
    const currentCategories = getCurrentPageCategories();

    let html = '<span class="category-nav-label">Kategorier:</span>';

    // Show all categories, highlight current page ones
    quizData.categories.forEach((cat, index) => {
        const pageIndex = Math.floor(index / CATEGORIES_PER_PAGE);
        const isActive = pageIndex === currentPage;
        html += `<button class="category-chip ${isActive ? '' : 'inactive'}" onclick="goToCategory('${cat.id}')">${cat.icon} ${cat.name}</button>`;
    });

    // Add page navigation
    html += `
        <div class="page-nav-compact">
            <button onclick="goToPrevPage()" ${currentPage === 0 ? 'disabled' : ''}>←</button>
            <span>${currentPage + 1}/${totalPages}</span>
            <button onclick="goToNextPage()" ${currentPage >= totalPages - 1 ? 'disabled' : ''}>→</button>
        </div>
    `;

    categoryNav.innerHTML = html;
}

// Go to a specific category
function goToCategory(categoryId) {
    const index = quizData.categories.findIndex(c => c.id === categoryId);
    if (index !== -1) {
        const targetPage = Math.floor(index / CATEGORIES_PER_PAGE);
        if (targetPage !== currentPage) {
            currentPage = targetPage;
            renderCategories();
            renderCategoryNav();
        }
        // Scroll to the category
        setTimeout(() => {
            const element = document.querySelector(`[data-category-id="${categoryId}"]`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }
}

// Render a single question
function renderQuestion(question, index, categoryId) {
    const questionId = `${categoryId}-q${index}`;
    return `
        <div class="question-item" data-question-id="${questionId}">
            <span class="question-number">${index + 1}</span>
            <span class="question-text">${question.q}</span>
            <button class="toggle-answer" onclick="toggleAnswer('${questionId}')">Vis</button>
            <div class="answer" id="answer-${questionId}">
                ${question.a}
            </div>
        </div>
    `;
}

// Render a category card
function renderCategory(category) {
    const questions = selectedQuestions[category.id] || [];
    const questionsHtml = questions.map((q, i) => renderQuestion(q, i, category.id)).join('');

    return `
        <div class="category-card" data-category-id="${category.id}">
            <div class="category-header">
                <h2>
                    <span class="category-icon">${category.icon}</span>
                    ${category.name}
                </h2>
                <div class="category-controls">
                    <button class="btn" onclick="refreshCategory('${category.id}')">↻</button>
                    <button class="btn" onclick="toggleCategoryAnswers('${category.id}')">👁</button>
                </div>
            </div>
            <div class="questions-list">
                ${questionsHtml}
            </div>
        </div>
    `;
}

// Render all categories for current page
function renderCategories() {
    const categories = getCurrentPageCategories();
    categoriesContainer.innerHTML = categories.map(cat => renderCategory(cat)).join('');
    renderCategoryNav();
}

// Toggle single answer visibility
function toggleAnswer(questionId) {
    const answerEl = document.getElementById(`answer-${questionId}`);
    const toggleBtn = document.querySelector(`[data-question-id="${questionId}"] .toggle-answer`);

    if (answerEl.classList.contains('visible')) {
        answerEl.classList.remove('visible');
        toggleBtn.textContent = 'Vis';
        toggleBtn.classList.remove('active');
    } else {
        answerEl.classList.add('visible');
        toggleBtn.textContent = 'Skjul';
        toggleBtn.classList.add('active');
    }
}

// Toggle all answers in a category
function toggleCategoryAnswers(categoryId) {
    const categoryCard = document.querySelector(`[data-category-id="${categoryId}"]`);
    const answers = categoryCard.querySelectorAll('.answer');
    const buttons = categoryCard.querySelectorAll('.toggle-answer');

    const allVisible = Array.from(answers).every(a => a.classList.contains('visible'));

    answers.forEach((answer, i) => {
        if (allVisible) {
            answer.classList.remove('visible');
            buttons[i].textContent = 'Vis';
            buttons[i].classList.remove('active');
        } else {
            answer.classList.add('visible');
            buttons[i].textContent = 'Skjul';
            buttons[i].classList.add('active');
        }
    });
}

// Refresh questions for a specific category
function refreshCategory(categoryId) {
    const category = quizData.categories.find(c => c.id === categoryId);
    if (category) {
        selectedQuestions[categoryId] = getRandomQuestions(category.questions, QUESTIONS_PER_CATEGORY);
        renderCategories();
    }
}

// Refresh all questions
function refreshAllQuestions() {
    initializeQuestions();
    renderCategories();
}

// Show all answers on current page
function showAllAnswers() {
    const answers = document.querySelectorAll('.answer');
    const buttons = document.querySelectorAll('.toggle-answer');

    answers.forEach((answer, i) => {
        answer.classList.add('visible');
        buttons[i].textContent = 'Skjul';
        buttons[i].classList.add('active');
    });
}

// Hide all answers on current page
function hideAllAnswers() {
    const answers = document.querySelectorAll('.answer');
    const buttons = document.querySelectorAll('.toggle-answer');

    answers.forEach((answer, i) => {
        answer.classList.remove('visible');
        buttons[i].textContent = 'Vis';
        buttons[i].classList.remove('active');
    });
}

// Navigate to previous page
function goToPrevPage() {
    if (currentPage > 0) {
        currentPage--;
        renderCategories();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Navigate to next page
function goToNextPage() {
    if (currentPage < getTotalPages() - 1) {
        currentPage++;
        renderCategories();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Event Listeners
refreshAllBtn.addEventListener('click', refreshAllQuestions);
showAllAnswersBtn.addEventListener('click', showAllAnswers);
hideAllAnswersBtn.addEventListener('click', hideAllAnswers);
prevPageBtn.addEventListener('click', goToPrevPage);
nextPageBtn.addEventListener('click', goToNextPage);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        goToPrevPage();
    } else if (e.key === 'ArrowRight') {
        goToNextPage();
    }
});

// Initialize
initializeQuestions();
renderCategories();
