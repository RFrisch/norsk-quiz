// Quiz Configuration
const CATEGORIES_PER_PAGE = 6;
const QUESTIONS_PER_CATEGORY = 10;

// State
let currentPage = 0;
let selectedQuestions = {};
let allAnswersVisible = false;

// DOM Elements
const categoriesContainer = document.getElementById('categories-container');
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

// Render a single question
function renderQuestion(question, index, categoryId) {
    const questionId = `${categoryId}-q${index}`;
    return `
        <div class="question-item" data-question-id="${questionId}">
            <div class="question-text">
                <span class="question-number">${index + 1}</span>
                ${question.q}
            </div>
            <button class="toggle-answer" onclick="toggleAnswer('${questionId}')">
                Vis svar
            </button>
            <div class="answer" id="answer-${questionId}">
                <strong>Svar:</strong> ${question.a}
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
                    <button class="btn btn-small" onclick="refreshCategory('${category.id}')">
                        ↻ Nye
                    </button>
                    <button class="btn btn-small" onclick="toggleCategoryAnswers('${category.id}')">
                        👁 Vis alle
                    </button>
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
    updatePagination();
}

// Update pagination controls
function updatePagination() {
    const totalPages = getTotalPages();
    pageInfo.textContent = `Side ${currentPage + 1} av ${totalPages}`;
    prevPageBtn.disabled = currentPage === 0;
    nextPageBtn.disabled = currentPage >= totalPages - 1;
}

// Toggle single answer visibility
function toggleAnswer(questionId) {
    const answerEl = document.getElementById(`answer-${questionId}`);
    const toggleBtn = document.querySelector(`[data-question-id="${questionId}"] .toggle-answer`);

    if (answerEl.classList.contains('visible')) {
        answerEl.classList.remove('visible');
        toggleBtn.textContent = 'Vis svar';
        toggleBtn.classList.remove('active');
    } else {
        answerEl.classList.add('visible');
        toggleBtn.textContent = 'Skjul svar';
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
            buttons[i].textContent = 'Vis svar';
            buttons[i].classList.remove('active');
        } else {
            answer.classList.add('visible');
            buttons[i].textContent = 'Skjul svar';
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
        buttons[i].textContent = 'Skjul svar';
        buttons[i].classList.add('active');
    });
}

// Hide all answers on current page
function hideAllAnswers() {
    const answers = document.querySelectorAll('.answer');
    const buttons = document.querySelectorAll('.toggle-answer');

    answers.forEach((answer, i) => {
        answer.classList.remove('visible');
        buttons[i].textContent = 'Vis svar';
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
