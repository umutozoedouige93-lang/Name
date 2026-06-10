// Smooth scroll to Join section
function scrollToJoin() {
  document.getElementById("join").scrollIntoView({ behavior: "smooth" });
}

// Handle form submission
document.getElementById("joinForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("🎉 Thank you for joining Youth Connect!");
  this.reset();
});