
// Находим форму на странице
const form = document.getElementById("contact-form");

// Находим место для вывода сообщения
const formMessage = document.getElementById("form-message");

// Обрабатываем отправку формы
form.addEventListener("submit", function(event) {

    // Отменяем стандартную отправку формы
    event.preventDefault();

    // Получаем значения полей
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Проверяем заполнение полей
    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Заполните все поля!";
        return;
    }

    // Проверяем наличие символа @ в Email
    if (!email.includes("@")) {
        formMessage.textContent = "Введите корректный Email!";
        return;
    }

    // Выводим сообщение об успехе
    formMessage.textContent = "Спасибо, " + name + "! Ваше сообщение принято.";

    // Очищаем форму
    form.reset();

});
