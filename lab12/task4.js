// Створюємо об'єкт person із початковими властивостями
const person = {
    firstName: "Олександр", // рядок, представляє ім'я особи
    lastName: "Коваленко",  // рядок, представляє прізвище особи
    age: 28                 // число, представляє вік особи
  };
  
  // Додаємо до об'єкта person нову властивість email
  person.email = "oleksandr.kovalenko@example.com";
  
  // Видаляємо властивість age з об'єкта person
  delete person.age;
  
  // Виводимо оновлений об'єкт person у консоль
  console.log(person);
