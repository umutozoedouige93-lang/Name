//nestedif Statement
let score=85;
if(score>=80 && score<=100){
    console.log("Grade:A");
    if(score>=90){
        console.log("Excellent work!")
    }else{
        console.log("Good job!");
    }
}else if(score>=70 && score<80){
    console.log("Grade:B");
    
}
else if(score<70 && score>=0){
    console.log("Failured")
}else{
    console.log("Failed to enter a valid score");
}