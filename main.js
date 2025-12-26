// A
var age = Number(prompt("Введите ваш возраст"));

if (age > 0 && age <= 18) {
  alert("Вы еще молоды, Вам нужно учиться");
} else if (age > 18 && age <= 50) {
  alert("Вам нужно работать");
} else if (age > 50 && age <= 59) {
  alert("Вам скоро на пенсию");
} else if (age > 59 && age <= 100) {
  alert("Вы пенсионер");
} else {
  alert("Что-то пошло не так");
}

// B
var time = Number(prompt("Введите время в цифрах (0–23)"));

switch (true) {
  case (time >= 0 && time <= 6):
    alert(time + " часа ночи");
    break;

  case (time >= 7 && time <= 10):
    alert(time + " часов утра");
    break;

  case (time >= 11 && time <= 17):
    alert(time + " часа дня");
    break;

  case (time >= 18 && time <= 23):
    alert(time + " часов вечера");
    break;

  default:
    alert("Неверное время");
}

// C
var a = Number(prompt("Введите первое число"));
var b = Number(prompt("Введите второе число"));
var c = Number(prompt("Введите третье число"));

var min = Math.min(a, b, c);
var max = Math.max(a, b, c);

var middle = a + b + c - min - max;

alert("Среднее число: " + middle);