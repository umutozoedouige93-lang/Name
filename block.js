if (true){
  let message="Inside if";
  console.log(message); 
}
//console.log(message);
for (let i=0;i<3;i++) {
  let loopValue=i*2;
  console.log(loopValue);
}
//console.log(i);
//console.log(loopValue);
{
  const temp ="Temporary";
  console.log(temp); 
}
//console.log(temp);  
function testVar() {
  if (true) {
    var x=1;   
    let y=2;     
  }
  console.log(x);
  console.log(y);   
}
testVar();
