// Variables

// 1 Decalre a variable named age and assign the value 20 to it.
let age = 20;
console.log(age);
// 2 Change the value of a variable name from "Alice" to "Bob"
let name = "Alice";
name = "Bob";
console.log(name);
// 3 Declare two variables, a(5) and b(10), and swap their values.
let a = 5;
let b = 10;

let swap = a;
a = b;
b = swap;
console.log(a, b);

// Arrays

// 4 Create an array called colors containing "red", "green", and "blue".
const colors = ["red", "green", "blue"];
console.log(colors);

// 5 Write code to print the last element of an array scores.
let scores = [20, 45, 5, 55, 8, 6, 66];
let lastElement = scores[scores.length - 1];
console.log(lastElement);

// 6 Add the numbers 100 to the end of the array marks.
let marks = [10, 20, 30, 40, 50, 60, 70, 80, 90];
marks.push(100);
console.log(marks);

// 7 Remove the first element of an array cities.
let cities = ["Kurnool", "Kadapa", "Hyderbad", "Nellore"];
cities.shift("Kurnool");
console.log(cities);

// 8 Find the sum of all element in array numbers = and print the results.
let sum = 0;
let sumArray = marks.reduce((acc, each) => acc + each, 0);
console.log(sumArray);

for (let i = 0; i < marks.length; i++) {
  sum = sum + marks[i];
}
console.log(sum);

// Objects

// 9 Create an object car with properties brand: "Toyota", "model", "Corolla", and year: 2022.
let car = {
  brand: "Toyata",
  model: "Corolla",
  year: 2022
};
console.log(car)

// 10 \\Update the model property of the object car to "Camry".
car.model= 'Carmy'
console.log(car)

// 11 Print all propety names (keys) of an object called student.
let student = {
  name : "jhon",
  age : 20,
course : "web development",
academy : "Carrer Sure Academy"
}
console.log(Object.keys(student))

// 12 Give person = { name: "Rahul", age:21,}add a property hobby with value "cricket".
let person ={
  name:"Rahul",
  age:21
}
person.hobby= "cricket"
console.log(person)

// Strings

// 13 Given a string word = "javascript", print the first character.
let word = "javascript"

console.log(word[0])

// 14 Reverse the string gree  = "hello"
let greet = "hello"
console.log(greet.split("").reverse().join(''))

// 15 Given text = "apple,banana,orange", split it into an array of fruits
let text = "apple,banana,orange"

console.log(text.split(","))
console.log(typeof text)

// 16 Replace the word "cat" with "dog" in the string sentence ="The cat sat on the mat".
let sentence =  "The cat sat on the mat"
sentence.cat = "dog"
console.log(sentence.replace("cat","dog"))

// Functions 

// 17 Write a function square that returns the square of a given number.
let square = (num)=>{
return num * num
}
console.log(square(5))
console.log(square(10))

// 18 Write a function isEven that checks if a given number if even
let isEven = (num) => num % 2 === 0
console.log(isEven(54))

// 19 Write a function getFirstElement that returns the first element of an array passed as a parameter.
let getFirstElement = (arr) => arr[0]

console.log(getFirstElement([20, 45, 5, 55, 8, 6, 66]))
console.log(getFirstElement([54,8,84,885,484,987]))

// 20 Write a function getfullName that atakes two parameters, firstName and lastName, and returns the full name as a string.
let getfullName = (firstName,lastName)=> {
 return firstName + " " + lastName
}
console.log(getfullName("Shaik","Musthafa"))
console.log(getfullName("Shaik","Adil"))