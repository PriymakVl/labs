// Створюємо масив об'єктів users із довільними властивостями
const users = [
    { name: "Олена", email: "olena@example.com", age: 25 },
    { name: "Андрій", email: "andriy@example.com", age: 30 },
    { name: "Марія", email: "maria@example.com", age: 22 }
  ];
  
  // Перебираємо всі елементи масиву за допомогою циклу for...of
  // та одразу виконуємо деструктуризацію властивостей об'єкта
  for (const { name, email, age } of users) {
    // Виводимо отримані значення в консоль
    console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
  }