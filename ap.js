document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("✅ Registration Successful!");
  this.reset();
});
