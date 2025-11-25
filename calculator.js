// Цены товаров
var prices = {
    laptop: 250,
    phone: 400,
    tablet: 150,
    monitor: 200
};

// Функция для расчета стоимости заказа
function calculateOrder(event) {
    event.preventDefault();
    
    var quantityField = document.getElementById("quantity");
    var productField = document.getElementById("product");
    var resultDiv = document.getElementById("result");
    var errorDiv = document.getElementById("error");
    
    var quantityValue = quantityField.value;
    var productValue = productField.value;
    
    // Скрываем предыдущие сообщения
    resultDiv.style.display = "none";
    errorDiv.style.display = "none";
    
    // Проверка корректности ввода с помощью регулярного выражения
    var quantityPattern = /^\d+$/;
    
    if (!quantityPattern.test(quantityValue)) {
        errorDiv.textContent = "Ошибка: введите корректное количество (только целые числа)";
        errorDiv.style.display = "block";
        return false;
    }
    
    var quantity = parseInt(quantityValue, 10);
    
    // Дополнительная проверка на положительное число
    if (quantity <= 0) {
        errorDiv.textContent = "Ошибка: количество должно быть больше нуля";
        errorDiv.style.display = "block";
        return false;
    }
    
    // Расчет стоимости
    var price = prices[productValue];
    var totalCost = price * quantity;
    
    // Вывод результата
    resultDiv.innerHTML = "Стоимость заказа: " + totalCost + " руб.";
    resultDiv.style.display = "block";
    
    return false;
}

// Инициализация после загрузки DOM
window.addEventListener("DOMContentLoaded", function (event) {
    var form = document.getElementById("orderForm");
    form.addEventListener("submit", calculateOrder);
});