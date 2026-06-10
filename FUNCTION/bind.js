function calculateTax(rate) {
  return this.price * (rate/100);
}

const product = {price:100};
const calculateVAT=calculateTax.bind(product,20);

console.log(calculateVAT());
