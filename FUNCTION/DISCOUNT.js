function discount(price,disper){
    return price-(price*disper/100);
}
let orgprice=200;
let discountrate=20;
let newprice=discount(orgprice,discountrate);
console.log(`original price,${orgprice},Discount price ${newprice}`);



const originalPrice = 100;
const discountPercentage = 20;

// Calculate the amount to take off
const savings = (originalPrice * discountPercentage) / 100;

// Subtract savings from original
const finalPrice = originalPrice - savings;

console.log(`You saved: $${savings}`);
console.log(`Final Price: $${finalPrice}`);