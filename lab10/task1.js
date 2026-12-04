const number = 7;

// Генерація таблиці множення за допомогою циклу for
console.log("--- Цикл for ---");
for (let i = 1; i <= 10; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}

// Генерація таблиці множення за допомогою циклу while
console.log("--- Цикл while ---");
let j = 1;
while (j <= 10) {
  console.log(`${number} x ${j} = ${number * j}`);
  j++;
}