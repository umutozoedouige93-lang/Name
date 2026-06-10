function fetchUser() {
  return new Promise((resolve, reject) =>{
    setTimeout(() => {
      const success = true; 
      success 
        ? resolve({ name: "Alice", id: 1 })
        : reject("Network error");
    }, 1000);
  });
}
fetchUser()
  .then(user => console.log(user)) 
  .catch(error => console.error(error));
