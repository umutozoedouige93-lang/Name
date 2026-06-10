async function getUserData(){
  try {
    const response = await fetch('https://api.example.com/user');
    const user = await response.json();
    console.log(user);
  } catch (error) {
    console.error("Failed:",error);
  }
}
getUserData();
