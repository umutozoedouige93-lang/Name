//a for-of loop in Javascript
console.log("Iterating over array elements:");
const arr=['apple','banana','cherry'];
for (const element of arr){
    console.log(`Element: ${element}`);
}
console.log("Loop finished:");
console.log("Iterating over string characters:");
const str="Hello World";
for(const char of str){
    console.log(`Character: ${char}`);
}
console.log("Loop finished.");
console.log("Iterating over object properties using object.values():");
const person={ name: 'John',age: 30,city: 'New York'};
for(const value of Object.values(person)){
    console.log(`Value: ${value}`);
}