// A for-in loop in Javascript
console.log("Iterating over object properties:")
const obj={a:1,b:2,c:3};
for(const key in obj){
    console.log(`Key: ${key}, Value:${obj[key]}`);
}
console.log("Loop finished.");
console.log("Iterating over array indices:")
const arr=['apple','banana','cherry'];
for (const keys in arr){
    console.log(`Index: ${keys}, Value:${arr[keys]}`);
}
console.log("Loop finished.");
console.log("Iterating over person object properties");
const person = {name: 'John', age: 30, city: 'New York'};
for (const prop in person) {
  console.log(`${prop} : ${person[prop]}`);
}
