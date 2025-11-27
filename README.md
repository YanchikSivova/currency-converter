<h1 align="center">Конвертер валют</h1>

![Главный экран](src/assets/screenshots/first-screen.png)

Приложение использует **фиктивные** курсы валют, заданные в CurrencyConverter.jsx (за основную валюту взят USD)
```javascript
const exchangeRates = {
    USD: 1,
    EUR: 0.85,
    CNY: 6.45,
    RUB: 75.50
};
```

<h2 align='center'>Работа приложения</h2>

Пользователь вводит сумму и выбирает валюту (по умолчанию доллар (USD)). Функция `convertCurrency` переводит введенное значение сначала в Доллар(USD), затем в заданную для перевода валюту (по умолчанию Евро(EUR)).

![корвертация долларов в евро](src/assets/screenshots/second-screen.png)
 **выбраны валюты по умолчанию*

 ![конвертация долларов в рубли](src/assets/screenshots/third-screen.png)
 **для конвертации выбраны рубли*

 Нажатие на кнопку **⇆** позволяет быстро и удобно поменять местами валюту, в которой вводится значение, и валюту, в которой выводится результат (реализовано в функции `swapCurrensies`).

---

Вы можете воспользоваться приложением по [ссылке](https://yanchiksivova.github.io/currency-converter/) <br><center>или</center>

Вы можете клонировать репозиторий на свой компьютер
```
git clone https://github.com/YanchikSivova/currency-converter.git
```
---
<p align='center'>Made by YanchikSivova💋</p>
