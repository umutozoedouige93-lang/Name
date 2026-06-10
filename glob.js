let counter = 0;
function increment() {
  counter++; 
}
increment();
console.log(counter);
function createCounter() {
  let count = 0; 
  
  return {
    increment: () => ++count,
    getCount: () => count
  };
}
const counter = createCounter();
counter.increment();
console.log(counter.getCount());
console.log(count); 

