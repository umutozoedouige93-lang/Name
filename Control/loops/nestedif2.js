let age=50;
let nationality='Rwandan';
if(age>=18){
    console.log("You are an Adult.")
    if(nationality==='Rwandan'){
        console.log("You are eligible to vote in Rwanda.");
    }else{
        console.log("You must be Rwandan to vote in Rwanda.");
    }
}else{
    console.log("You are a minor.");
    console.log("You must be at least 18 years old to vote.");
}