const button = document.getElementById('theme-toggle');
const themeName = document.getElementById('theme-name');

button.addEventListener('click', () => {
    // Добавляем класс, если его нет, и убираем, если он есть
    const isDark = document.body.classList.toggle('dark');

    // Надпись на кнопке говорит, что произойдёт при следующем нажатии
    button.textContent = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    themeName.textContent = isDark ? 'тёмная' : 'светлая';
});
