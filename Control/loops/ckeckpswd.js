// checking password using while loop but limit to 3 attempts
let correctPassword="secure123";
let userInput="";
let attempts=0;
const maxAttemps=3;
while(userInput !== correctPassword && attempts<maxAttemps){
    userInput=prompt("Enter your password:");
    attempts++;
}
if(userInput === correctPassword){
    alert("Access granted!");
}else{
    alert("Access denied! Too many incorect attempts.");
}_