// 1. Створюємо об'єкт гравця з іменем, здоров'ям (100) та силою атаки (20)
const player = {
    name: "Герой",
    health: 100,
    attackPower: 20
  };
  
  // 2. Створюємо об'єкт монстра з назвою, здоров'ям (80) та силою атаки (15)
  const monster = {
    name: "Гоблін",
    health: 80,
    attackPower: 15
  };
  
  // 3. Створюємо масив інвентарю, у якому зберігаються предмети гравця
  const inventory = ["меч", "щит", "зілля здоров'я"];
  
  // 4. Функція атаки гравця по монстру
  function attack() {
    console.log(`${player.name} атакує монстра!`);
    // Зменшуємо здоров'я монстра на величину сили атаки гравця
    monster.health -= player.attackPower;
  
    // Запобігаємо відображенню від'ємного значення здоров'я
    if (monster.health < 0) {
      monster.health = 0;
    }
  
    console.log(`Здоров'я монстра: ${monster.health} HP\n`);
  }
  
  // 5. Функція атаки монстра по гравцю
  function monsterAttack() {
    console.log(`Монстр атакує героя!`);
    // Зменшуємо здоров'я гравця на величину сили атаки монстра
    player.health -= monster.attackPower;
  
    // Запобігаємо відображенню від'ємного значення здоров'я
    if (player.health < 0) {
      player.health = 0;
    }
  
    console.log(`Здоров'я героя: ${player.health} HP\n`);
  }
  
  // 6. Функція для виведення поточного стану гравця, монстра та інвентарю
  function showStatus() {
    console.log(`Гравець: ${player.name}`);
    console.log(`Здоров'я: ${player.health} HP`);
    console.log(`Інвентар: ${inventory.join(", ")}\n`);
  
    console.log(`Монстр: ${monster.name}`);
    console.log(`Здоров'я: ${monster.health} HP\n`);
  }
  
  // --- Початок виконання програми ---
  console.log("Гра «Битва з монстром»\n");
  
  // Виводимо початковий стан учасників перед боєм
  showStatus();
  
  // Лічильник раундів
  let round = 1;
  
  // 7. Цикл битви: триває, поки здоров'я обох учасників більше нуля
  while (player.health > 0 && monster.health > 0) {
    console.log(`=== Раунд ${round} ===`);
  
    // Хід гравця
    attack();
  
    // Перевіряємо, чи вижив монстр перед тим, як дати йому хід у відповідь
    if (monster.health <= 0) {
      break;
    }
  
    // Хід монстра
    monsterAttack();
  
    // Переходимо до наступного раунду
    round++;
  }
  
  // 8. Визначаємо переможця та виводимо фінальне повідомлення
  if (player.health > 0) {
    console.log("🏆 Перемога!");
    console.log(`${player.name} переміг монстра!`);
  } else {
    console.log("💀 Поразка!");
    console.log(`Монстр ${monster.name} переміг у цій битві.`);
  }