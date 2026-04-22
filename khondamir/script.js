// 1 - misol
let son = +prompt("Son kiriting")

if (son % 2 === 0) {
    alert("Kiritilgan son juft")
} else {
    alert("Kiritilgan son toq")
}
// 2 - misol
let num = +prompt("Son kiriting")
let num1 = +prompt("")
if (num > num1) {
    alert(`Birinchi son: ${num} katta`)
}
else {
    alert(`Ikkinchi son: ${num1} katta`)
}
// 3 - misol
let yil = Number(prompt("Tugilgan yil:"))
alert(2026 - yil)


// 4 - misol
let a = 3;
let b = 5;
let c = 7;
let engKatta;
if (a >= b && a >= c) {
    alert(engKatta = a)
}
else if (b >= a && b >= c) {
    alert(engKatta = b)
}
else {
    alert(engKatta = c)
}
console.log(engKatta);


// 5 - misol
let x = +prompt("Son1 kiriting", '');
let y = +prompt("Son2 kiriting", '');
alert(`x + y = ${x + y},    x - y = ${x - y},   x * y = ${x * y},   x / y = ${x / y}`);


// 6 - misol
let yigindi = 0;

for (let i = 1; i <= 10; i++) {
    yigindi += i;
}
alert(`1 dan 10 gacha bolgan sonlar yigindisi: ${yigindi}`);
