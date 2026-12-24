const button = document.getElementById('theme-toggle');
const themeName = document.getElementById('theme-name');

button.addEventListener('click', () => {
    // Додаємо клас, якщо його немає, і прибираємо, якщо він є
    const isDark = document.body.classList.toggle('dark');

    // Напис на кнопці показує, що станеться при наступному натисканні
    button.textContent = isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему';
    themeName.textContent = isDark ? 'темна' : 'світла';
});
