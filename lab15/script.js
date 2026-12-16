document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');

  // Поля введення
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const termsCheckbox = document.getElementById('terms');

  // Контейнери помилок та статусу
  const usernameError = document.getElementById('usernameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const confirmPasswordError = document.getElementById('confirmPasswordError');
  const termsError = document.getElementById('termsError');
  const formSuccess = document.getElementById('formSuccess');

  // Кнопки
  const resetBtn = document.getElementById('resetBtn');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');

  // Допоміжна функція для відображення стану поля
  function setFieldStatus(inputElement, errorElement, message) {
    if (message) {
      inputElement.classList.remove('valid');
      inputElement.classList.add('invalid');
      errorElement.textContent = message;
      return false;
    } else {
      inputElement.classList.remove('invalid');
      inputElement.classList.add('valid');
      errorElement.textContent = '';
      return true;
    }
  }

  // Функції валідації кожного обов'язкового поля
  function validateUsername() {
    const value = usernameInput.value.trim();
    if (value === '') {
      return setFieldStatus(usernameInput, usernameError, "Ім'я є обов'язковим полем.");
    }
    if (value.length < 2) {
      return setFieldStatus(usernameInput, usernameError, "Ім'я повинно містити щонайменше 2 символи.");
    }
    return setFieldStatus(usernameInput, usernameError, '');
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (value === '') {
      return setFieldStatus(emailInput, emailError, "Email є обов'язковим полем.");
    }
    if (!emailPattern.test(value)) {
      return setFieldStatus(emailInput, emailError, 'Введіть коректну адресу електронної пошти.');
    }
    return setFieldStatus(emailInput, emailError, '');
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (value === '') {
      return setFieldStatus(passwordInput, passwordError, "Пароль є обов'язковим полем.");
    }
    if (value.length < 6) {
      return setFieldStatus(passwordInput, passwordError, 'Пароль повинен містити щонайменше 6 символів.');
    }
    return setFieldStatus(passwordInput, passwordError, '');
  }

  function validateConfirmPassword() {
    const passwordValue = passwordInput.value;
    const confirmValue = confirmPasswordInput.value;

    if (confirmValue === '') {
      return setFieldStatus(confirmPasswordInput, confirmPasswordError, 'Підтвердіть введений пароль.');
    }
    if (confirmValue !== passwordValue) {
      return setFieldStatus(confirmPasswordInput, confirmPasswordError, 'Паролі не збігаються.');
    }
    return setFieldStatus(confirmPasswordInput, confirmPasswordError, '');
  }

  function validateTerms() {
    if (!termsCheckbox.checked) {
      termsError.textContent = 'Необхідно погодитися з умовами для завершення реєстрації.';
      return false;
    }
    termsError.textContent = '';
    return true;
  }

  // Перемикання видимості пароля
  function togglePasswordVisibility(input, button) {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    button.textContent = isPassword ? 'Сховати' : 'Показати';
  }

  // 1. Подія INPUT (миттєва перевірка під час введення)
  usernameInput.addEventListener('input', () => {
    formSuccess.classList.remove('visible');
    validateUsername();
  });

  emailInput.addEventListener('input', () => {
    formSuccess.classList.remove('visible');
    validateEmail();
  });

  passwordInput.addEventListener('input', () => {
    formSuccess.classList.remove('visible');
    validatePassword();
    // Якщо підтвердження вже вводилось, перевіряємо збіг повторно
    if (confirmPasswordInput.value !== '') {
      validateConfirmPassword();
    }
  });

  confirmPasswordInput.addEventListener('input', () => {
    formSuccess.classList.remove('visible');
    validateConfirmPassword();
  });

  termsCheckbox.addEventListener('change', () => {
    formSuccess.classList.remove('visible');
    validateTerms();
  });

  // 2. Подія BLUR (перевірка при втраті фокуса)
  usernameInput.addEventListener('blur', validateUsername);
  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);
  confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

  // 3. Подія CLICK (кнопки «Показати пароль» та «Очистити»)
  togglePasswordBtn.addEventListener('click', () => {
    togglePasswordVisibility(passwordInput, togglePasswordBtn);
  });

  toggleConfirmPasswordBtn.addEventListener('click', () => {
    togglePasswordVisibility(confirmPasswordInput, toggleConfirmPasswordBtn);
  });

  resetBtn.addEventListener('click', () => {
    form.reset();

    // Скидаємо візуальні класи валідації
    const textInputs = [usernameInput, emailInput, passwordInput, confirmPasswordInput];
    textInputs.forEach((input) => {
      input.classList.remove('valid', 'invalid');
    });

    // Повертаємо прихований тип полям пароля
    passwordInput.type = 'password';
    togglePasswordBtn.textContent = 'Показати';
    confirmPasswordInput.type = 'password';
    toggleConfirmPasswordBtn.textContent = 'Показати';

    // Очищуємо тексти помилок і банер успіху
    const errorElements = [usernameError, emailError, passwordError, confirmPasswordError, termsError];
    errorElements.forEach((el) => {
      el.textContent = '';
    });

    formSuccess.textContent = '';
    formSuccess.classList.remove('visible');
  });

  // 4. Подія SUBMIT (загальна перевірка перед надсиланням)
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    if (
      isUsernameValid &&
      isEmailValid &&
      isPasswordValid &&
      isConfirmPasswordValid &&
      isTermsValid
    ) {
      formSuccess.textContent = 'Форму успішно заповнено!';
      formSuccess.classList.add('visible');
    } else {
      formSuccess.classList.remove('visible');
    }
  });
});