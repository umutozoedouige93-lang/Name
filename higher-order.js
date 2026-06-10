function applyOperation(a,b,operation){
  return operation(a, b);
}
function add(a,b){
  return a+b;
}
function multiply(c,d){
  return c*d;
}
console.log(applyOperation(50,5,add));
console.log(applyOperation(50,6,multiply)); 
