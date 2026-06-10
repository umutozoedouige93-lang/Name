//Switch Case Statement Arithmetic Example
let num1=10;
let num2=5;
let operator='+';
let result;
switch(operator){
    case'+':
    result=num1+num2;
   // console.log(`Result: ${result}`);
    break;
     case'-':
    result=num1-num2;
   // console.log(`Result: ${result}`);
    break;
      case'/':
    result=num1/num2;
   // console.log(`Result: ${result}`);
    break;
      case'*':
    result=num1*num2;
   // console.log(`Result: ${result}`);
    break;
      case'%':
    result=num1%num2;
   // console.log(`Result: ${result}`);
    break;
    
    default:
        console.log("Invalid operator");
    
}
console.log(`Result:${num1} ${operator} ${num2} = ${result}`);