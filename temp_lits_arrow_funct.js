let firtName = "Zaeem";
let age = 24;

let message = `My name is ${firtName} and I am ${age} years old.`;

console.log(message);

function creatHtml() {

  let html = `<h1>${firtName}</h1>
  <p>My name is ${firtName} and I am ${age} years old.</p>`;

  return html;
}

console.log(creatHtml());

function greet() {
  return "Hello my name is Zaeem";

}

console.log(greet());

const greet2 = () => {
  return "Hello my name is Zaeem";

};

console.log(greet());

let fruits = ["apple", "banana", "orange"];

fruits.forEach(fruit => {
  console.log(fruit);
});

let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(number => number * 2);

console.log(doubled);

let numbers2 = [1, 2, 3, 4, 5];
let evenNumbers = numbers2.filter(number => number % 2 === 0);

console.log(evenNumbers);