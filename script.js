// Получаем элементы DOM
const form = document.getElementById('commentForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const commentInput = document.getElementById('comment');
const commentsContainer = document.getElementById('commentsList');
const countSpan = document.getElementById('commentsCount');

// Элементы для ошибок
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const commentError = document.getElementById('comment-error');

// Хранилище комментариев (аналог useState)
let commentsArray = [];

// Функция отображения ошибки
function showError(inputEl, errorEl, message) {
    inputEl.classList.add('error-border');
    errorEl.textContent = message;
    errorEl.style.display = 'flex';
    inputEl.setAttribute('aria-invalid', 'true');
}

// Функция скрытия ошибки
function hideError(inputEl, errorEl) {
    inputEl.classList.remove('error-border');
    errorEl.style.display = 'none';
    inputEl.setAttribute('aria-invalid', 'false');
}

// Защита от XSS
function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Рендер списка комментариев
function renderComments() {
    if (commentsArray.length === 0) {
        commentsContainer.innerHTML = `<div class="empty-message">🌸 Пока нет комментариев. Будьте первым! ✨</div>`;
        countSpan.textContent = '0';
        return;
    }
    
    countSpan.textContent = commentsArray.length;
    const html = commentsArray.map(comment => `
        <div class="comment-item">
            <div>
                <span class="comment-name">💜 ${escapeHtml(comment.name)}</span>
                <span class="comment-email">📧 ${escapeHtml(comment.email)}</span>
            </div>
            <div class="comment-text">${escapeHtml(comment.text)}</div>
        </div>
    `).join('');
    
    commentsContainer.innerHTML = html;
}

// Валидация формы
function validateForm() {
    let isValid = true;
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const commentValue = commentInput.value.trim();

    // Валидация имени
    if (nameValue === '') {
        showError(nameInput, nameError, 'Имя не должно быть пустым');
        isValid = false;
    } else {
        hideError(nameInput, nameError);
    }

    // Валидация email
    if (emailValue === '') {
        showError(emailInput, emailError, 'Email не должен быть пустым');
        isValid = false;
    } else if (!emailValue.includes('@')) {
        showError(emailInput, emailError, 'Email должен содержать символ @');
        isValid = false;
    } else {
        hideError(emailInput, emailError);
    }

    // Валидация комментария
    if (commentValue === '') {
        showError(commentInput, commentError, 'Комментарий не должен быть пустым');
        isValid = false;
    } else if (commentValue.length < 5) {
        showError(commentInput, commentError, 'Комментарий должен содержать минимум 5 символов');
        isValid = false;
    } else {
        hideError(commentInput, commentError);
    }

    return isValid;
}

// Очистка формы
function clearForm() {
    nameInput.value = '';
    emailInput.value = '';
    commentInput.value = '';
    hideError(nameInput, nameError);
    hideError(emailInput, emailError);
    hideError(commentInput, commentError);
}

// Обработчик отправки
function handleSubmit(event) {
    event.preventDefault();

    if (validateForm()) {
        const newComment = {
            id: Date.now(),
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            text: commentInput.value.trim()
        };
        
        // Добавляем в начало списка
        commentsArray.unshift(newComment);
        
        // Перерисовываем
        renderComments();
        
        // Очищаем форму
        clearForm();
    }
}

// Очистка ошибок при вводе (реалтайм)
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
        hideError(nameInput, nameError);
    }
});

emailInput.addEventListener('input', () => {
    const emailValue = emailInput.value.trim();
    if (emailValue !== '' && emailValue.includes('@')) {
        hideError(emailInput, emailError);
    }
});

commentInput.addEventListener('input', () => {
    const commentValue = commentInput.value.trim();
    if (commentValue !== '' && commentValue.length >= 5) {
        hideError(commentInput, commentError);
    }
});

// Вешаем обработчик на форму
form.addEventListener('submit', handleSubmit);