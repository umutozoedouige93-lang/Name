function calculateTax() {
  const taxRate = 0.15;
  
  return function(price) {
    return price * taxRate;
  };
}
const taxCalculator = calculateTax();
//console.log(taxRate);
console.log(taxCalculator(100));
function outer() {
  let secret = "123";
  
  function inner() {
    console.log(secret);
  }
  
  inner();
}
