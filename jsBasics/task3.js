// Створюємо змінні та присвоюємо їм числові значення радіуса та висоти циліндра
const radius = 5;
const height = 10;

// Обчислюємо об'єм циліндра за формулою π * radius^2 * height
const volume = Math.PI * (radius ** 2) * height; 

// Виводимо результат, округлений до 2 знаків після крапки
console.log(volume.toFixed(2));