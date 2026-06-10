const API_KEY = "abc123";
function fetchData() {
  console.log("From function call:", API_KEY);
}
if (true) {
  console.log("From if: ", API_KEY);
}
fetchData();
console.log("From random:", API_KEY); 
console.log("From window:",window.API_KEY);

