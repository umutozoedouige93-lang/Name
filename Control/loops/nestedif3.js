//nestedif Statement
let passenger=true;
let trafficlight="red";
if(passenger){
    console.log("There are passengers wait to cross the road.");
    if(trafficlight==="green"){
        console.log("You can cross the road.");
    }else{
        console.log("Wait for the green light.");
    }
}else{
    console.log("No passengers to cross the road");
}