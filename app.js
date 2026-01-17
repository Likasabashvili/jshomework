//1
let num1 = 7.45;
let num2 = "13.56";

num2 = Number(num2);
num1 = Math.round(num1);
num2 = Math.round(num2);

let result = num1 * num2;
document.write(result);

//2
let number1 = 20.3;
let number2 = 27.2;
let result2 = (number1 + number2).toFixed(2);
document.write("<br>" + result2);

//3
let num = 77;
let squeare = Math.sqrt(num);
let result3 = Number(squeare.toFixed(1));
console.log(result3);

//4
let numm = 3.55;
let result4 = Math.pow(numm, 3);
result4 = Number(result4.toFixed(2));
console.log(result4);

//5
function info(string) {
  alert(string);
}
info("გამარჯობა, მე ვარ ლიკა");

//6
function exponentiation(num1, num2) {
  let result = Math.pow(num1, num2);
  alert(result);
  return result;
}
exponentiation(4, 3);

//7
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));

//8
function stringlength(str, length) {
  return str.slice(0, length);
}
console.log(stringlength("hello", 3));

//9
function address(addr) {
  document.getElementById("my-Address").innerHTML += "<br>" + addr;
}
let useradress = prompt("შეიყვანეთ თქვენი მისამართი:");
address(useradress);

// 10
function numbers(num1, num2, type) {
  let product = num1 * num2;
  if (type === 'units') {
    return Math.round(product);
  } else if (type === "tens") {
    return Math.round(product / 10) * 10;
  } else if (type === "hundreds") {
    return Math.round(product / 100) * 100;
  } else {
    return "არასწორი ტიპი";
  }
}
console.log(numbers(3.5, 4.6, 'units'));
console.log(numbers(3.5, 4.6, 'tens'));
console.log(numbers(3.5, 4.6, 'hundreds'));

//11
function remove (text) {
    return text.replace ('HTML', '');
}
console.log(remove('lika sabashvili'))

//12
const squared = (num) => num * num;
console.log(squared(5));