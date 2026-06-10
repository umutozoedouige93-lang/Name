function outer(){
    let secret='123';
    function inner(){
        console.log(secret);
    }
    inner();
}
outer();