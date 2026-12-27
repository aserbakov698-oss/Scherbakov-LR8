'use strict';
const logoElement = document.querySelector('.logo');
const heroBlock = document.querySelector('.welcome_block');
logoElement.addEventListener('click', () => {
    heroBlock.classList.toggle('welcome_block--alternate');
});
const serviceCards = document.querySelectorAll('.service_card');
serviceCards.forEach(card => {
    card.addEventListener('click', (event) => {
        const target = event.currentTarget;
        target.classList.toggle('service_card--faded');
    });
});
const subscriptionForm = document.getElementById('subscriptionForm');
const formMessage = document.getElementById('formMessage');
const resultBlock = document.getElementById('subscriptionResult');

const fields = {
    name: document.getElementById('subName'),
    email: document.getElementById('subEmail'),
    topic: document.getElementById('subTopic'),
    terms: document.getElementById('subTerms')
};
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
function validateName(value) {
    const name = value.trim();
    if (name === '') return 'Введите ваше имя.';
    if (name.length < 2) return 'Имя должно содержать не менее 2 символов.';
    return '';
}
function validateEmail(value) {
    const email = value.trim();
    if (email === '') return 'Введите электронную почту.';
    if (!isValidEmail(email)) return 'Введите email в формате name@example.com.';
    return '';
}
function validateTopic(value) {
    if (value === '') return 'Выберите тематику рассылки.';
    return '';
}
function validateTerms(isChecked) {
    return isChecked ? '' : 'Необходимо согласиться с рассылкой.';
}

function showError(field, errorId, errorText) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = errorText;
    field.setAttribute('aria-invalid', errorText ? 'true' : 'false');
    return errorText === '';
}
function validateField(name) {
    switch (name) {
        case 'name':
            return showError(fields.name, 'subNameError', validateName(fields.name.value));
        case 'email':
            return showError(fields.email, 'subEmailError', validateEmail(fields.email.value));
        case 'topic':
            return showError(fields.topic, 'subTopicError', validateTopic(fields.topic.value));
        case 'terms':
            return showError(fields.terms, 'subTermsError', validateTerms(fields.terms.checked));
        default:
            return true;
    }
}
function validateForm() {
    return [
        validateField('name'),
        validateField('email'),
        validateField('topic'),
        validateField('terms')
    ].every(result => result === true);
}
Object.entries(fields).forEach(([name, field]) => {
    const eventName = field.type === 'checkbox' ? 'change' : 'blur';
    field.addEventListener(eventName, () => validateField(name));

 
    if (field.type !== 'checkbox') {
        field.addEventListener('input', () => {
            if (field.getAttribute('aria-invalid') === 'true') {
                validateField(name);
            }
        });
    }
});
subscriptionForm.addEventListener('submit', (event) => {
    event.preventDefault();  
    if (!validateForm()) {
        formMessage.textContent = 'Пожалуйста исправьте ошибки.';
        formMessage.style.color = '#ff15008a';

         
        const firstInvalid = subscriptionForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
    }
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const topic = fields.topic.value;
    const topicText = fields.topic.options[fields.topic.selectedIndex].text;
    const resultText =
        '<strong>Данные подписки:</strong><br>' +
        'Имя: ' + name + '<br>' +
        'Email: ' + email + '<br>' +
        'Тема: ' + topicText;
        alert('<Благодарим за подписку!\n\n' +
          'Имя: ' + name + '\n' +
          'Email: ' + email + '\n' +
          'Тема: ' + topicText);
          resultBlock.innerHTML = resultText;
          resultBlock.classList.add('subscription-result--visible');
          formMessage.textContent = 'Вы успешно подписались на рассылку!!!';
          formMessage.style.color = '#20700070';
          subscriptionForm.reset();
          Object.values(fields).forEach(field => {
        field.setAttribute('aria-invalid', 'false');
    });
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
});