// Получаем элементы DOM
const form = document.getElementById('commentForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const commentInput = document.getElementById('comment');
const commentsList = document.getElementById('commentsList');
const commentsCountSpan = document.getElementById('commentsCount');

// Элементы для ошибок
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const commentError = document.getElementById('comment-error');

// Хранилище комментариев (useState аналог)
let comments = [];

// Функция отображения ошибки
function showError(inputElement, errorElement, message) {
    inputElement.classList.add('error-border');
    errorElement.textContent = message;
    errorElement.style.display = 'flex';
    inputElement.setAttribute('aria-invalid', 'true');
}

// Функция скрытия ошибки
function hideError(inputElement, errorElement) {
    inputElement.classList.remove('error-border');
    errorElement.style.display = 'none';
    inputElement.setAttribute('aria-invalid', 'false');
}

// Валидация формы
function validateForm() {
    let isValid = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const comment = commentInput.value.trim();

    // Валидация имени
    if (name === '') {
        showError(nameInput, nameError, 'Имя не должно быть пустым');
        isValid = false;
    } else {
        hideError(nameInput, nameError);
    }

    // Валидация email
    if (email === '') {
        showError(emailInput, emailError, 'Email не должен быть пустым');
        isValid = false;
    } else if (!email.includes('@')) {
        showError(emailInput, emailError, 'Email должен содержать символ @');
        isValid = false;
    } else {
        hideError(emailInput, emailError);
    }

    // Валидация комментария
    if (comment === '') {
        showError(commentInput, commentError, 'Комментарий не должен быть пустым');
        isValid = false;
    } else if (comment.length < 5) {
        showError(commentInput, commentError, 'Комментарий должен содержать минимум 5 символов');
        isValid = false;
    } else {
        hideError(commentInput, commentError);
    }

    return isValid;
}

// Рендер списка комментариев
function renderComments() {
    if (comments.length === 0) {
        commentsList.innerHTML = '<div class="empty-comments">✧ Пока нет комментариев ✧<br>Будьте первым, кто украсит этот пост!</div>';
        commentsCountSpan.textContent = '0';
        return;
    }

    commentsCountSpan.textContent = comments.length;
    
    const commentsHTML = comments.map(comment => `
        <div class="comment">
            <div class="comment-header">
                <span class="comment-name">💜 ${escapeHtml(comment.name)}</span>
                <span class="comment-email">📧 ${escapeHtml(comment.email)}</span>
            </div>
            <p class="comment-text">${escapeHtml(comment.text)}</p>
        </div>
    `).join('');
    
    commentsList.innerHTML = commentsHTML;
}

// Защита от XSS (экранирование HTML)
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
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

// Обработчик отправки формы
function handleSubmit(event) {
    event.preventDefault();

    if (validateForm()) {
        // Создаём новый комментарий
        const newComment = {
            id: Date.now(),
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            text: commentInput.value.trim()
        };

        // Добавляем в начало списка (как useState)
        comments.unshift(newComment);
        
        // Перерисовываем комментарии
        renderComments();
        
        // Очищаем форму
        clearForm();
    }
}

// Очистка ошибки при вводе (реалтайм валидация для удобства)
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
        hideError(nameInput, nameError);
    }
});

emailInput.addEventListener('input', () => {
    const email = emailInput.value.trim();
    if (email !== '' && email.includes('@')) {
        hideError(emailInput, emailError);
    }
});

commentInput.addEventListener('input', () => {
    const comment = commentInput.value.trim();
    if (comment !== '' && comment.length >= 5) {
        hideError(commentInput, commentError);
    }
});

// Вешаем обработчик на форму
form.addEventListener('submit', handleSubmit);