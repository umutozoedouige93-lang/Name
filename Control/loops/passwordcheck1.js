//attempts counter
let attempts=0;
const maxAttemps=3;
const correctPassword="secret123";

while(attempts<maxAttemps){
    const userPassword=prompt("Enter password");
    if(userPassword===correctPassword){
        alert("Login successful!");
        break;
    }
else{
    attempts++;
    alert(`Incorrect password.You have ${maxAttemps-attempts}attemps left.`);
}
}
if (attempts===maxAttemps && prompt("Enter password:") !==correctPassword){
    alert("Too many failed attempts.Access denied.");
}