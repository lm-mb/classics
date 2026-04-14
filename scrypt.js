function handleResponse(answer) {
    // Находим элемент, куда будем писать ответ
    const textElement = document.getElementById('answer-text');
    
    if (answer === 'yes') {
        // Реакция на "Да"
        textElement.textContent = "Отлично!";
        textElement.style.color = "#2d5a27"; // Красивый зеленый
        textElement.style.fontSize = "24px";
    } else if (answer === 'no') {
        // Реакция на "Нет"
        textElement.textContent = "Очень напрасно!";
        textElement.style.color = "#d32f2f"; // Красный цвет для акцента
        textElement.style.fontSize = "24px";
    }
    
    // Добавим немного магии: пусть текст плавно появится
    textElement.style.opacity = 0;
    setTimeout(() => {
        textElement.style.transition = "opacity 0.5s";
        textElement.style.opacity = 1;
    }, 10);
}