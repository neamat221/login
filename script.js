const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "admin@gmail.com" && password === "Admin123") {
    message.style.color = "green";
    message.textContent = "Login Successful!";
  } else {
    message.style.color = "red";
    message.textContent = "Invalid Email or Password!";
  }
});
