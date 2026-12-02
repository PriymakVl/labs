// 1. Батьківський клас Character для спільних властивостей і логіки всіх персонажів
class Character {
    // Приватне поле для інкапсуляції здоров'я (п. 9)
    #health;
  
    constructor(name, health, attackPower) {
      this.name = name;
      this.#health = health;
      this.attackPower = attackPower;
    }
  
    // Геттер для безпечного читання поточного рівня здоров'я
    get health() {
      return this.#health;
    }
  
    // 6. Метод отримання шкоди, який змінює приватну властивість здоров'я
    takeDamage(damage) {
      this.#health -= damage;
  
      // Запобігаємо відображенню від'ємного значення здоров'я
      if (this.#health < 0) {
        this.#health = 0;
      }
  
      console.log(`Здоров'я ${this.name}: ${this.#health} HP\n`);
    }
  
    // 5. Метод атаки іншого персонажа
    attack(target) {
      console.log(`${this.name} атакує ${target.name}!`);
      target.takeDamage(this.attackPower);
    }
  
    // 8. Метод перевірки, чи живий персонаж
    isAlive() {
      return this.#health > 0;
    }
  
    // 7. Базовий метод виведення поточного стану персонажа
    showStatus() {
      console.log(`Ім'я: ${this.name}`);
      console.log(`Здоров'я: ${this.#health} HP`);
    }
  }
  
  // 2. Клас гравця, який наслідує Character
  class Player extends Character {
    constructor(name = "Герой", health = 100, attackPower = 20) {
      // Викликаємо конструктор батьківського класу
      super(name, health, attackPower);
      // 4. Масив інвентарю гравця
      this.inventory = ["меч", "щит", "зілля здоров'я"];
    }
  
    // Перевизначаємо метод showStatus для виведення інвентарю гравця
    showStatus() {
      console.log(`Гравець: ${this.name}`);
      console.log(`Здоров'я: ${this.health} HP`);
      console.log(`Інвентар: ${this.inventory.join(", ")}\n`);
    }
  }
  
  // 3. Клас монстра, який наслідує Character
  class Monster extends Character {
    constructor(name = "Гоблін", health = 80, attackPower = 15) {
      // Викликаємо конструктор батьківського класу
      super(name, health, attackPower);
    }
  
    // Перевизначаємо метод showStatus для форматування виводу монстра
    showStatus() {
      console.log(`Монстр: ${this.name}`);
      console.log(`Здоров'я: ${this.health} HP\n`);
    }
  }
  
  // --- Початок виконання програми ---
  console.log("Гра «Битва з монстром»\n");
  
  // 10. Створюємо екземпляри класів Player та Monster за допомогою new
  const player = new Player("Герой", 100, 20);
  const monster = new Monster("Гоблін", 80, 15);
  
  // Виводимо початковий стан учасників перед боєм
  player.showStatus();
  monster.showStatus();
  
  // Лічильник раундів
  let round = 1;
  
  // 11. Цикл битви: триває, поки обидва персонажі залишаються живими
  while (player.isAlive() && monster.isAlive()) {
    console.log(`=== Раунд ${round} ===`);
  
    // Хід гравця
    player.attack(monster);
  
    // Перевіряємо, чи вижив монстр перед його ходом у відповідь
    if (!monster.isAlive()) {
      break;
    }
  
    // Хід монстра
    monster.attack(player);
  
    // Переходимо до наступного раунду
    round++;
  }
  
  // 12. Визначаємо переможця та виводимо фінальне повідомлення
  if (player.isAlive()) {
    console.log("🏆 Перемога!");
    console.log(`${player.name} переміг монстра!`);
  } else {
    console.log("💀 Поразка!");
    console.log(`Монстр ${monster.name} переміг у цій битві.`);
  }