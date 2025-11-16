var str = "string";
var num = 10;
var empty;


console.log(empty);
console.log(2 > num);
console.log(5 < num);

console.log(str * num);
console.log(typeof num);
console.log(typeof str);

var price = prompt('Введите сумму покупки:')
var finalprice
var rounded
if (price <= 100 && price > 0) {
    alert('У вас нет скидки')
    console.log('У вас нет скидки')
} else if (price > 100 && price <= 500) {
    finalprice = price - (price * 0.05 )
    rounded = finalprice.toFixed(2)
    alert('Сумма покупки с учетом скидки: ' + rounded)
    console.log('Сумма покупки с учетом скидки: ' + rounded)
} else if (price > 500 && price <= 1000) {
    finalprice = price - (price * 0.10)
    rounded = finalprice.toFixed(2)
    alert('Сумма покупки с учетом скидки: ' + rounded)
    console.log('Сумма покупки с учетом скидки: ' + rounded)
} else if (price > 1000) {
    finalprice = price - (price * 0.15)
    rounded = finalprice.toFixed(2)
    alert('Сумма покупки с учетом скидки: ' + rounded)
    console.log('Сумма покупки с учетом скидки: ' + rounded)
} else {
    alert('Введите корректную сумму покупки !')
    console.log('Введите корректную сумму покупки !')
}