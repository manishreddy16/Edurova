// Email pattern
var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Login
function validateLogin() {
  var email = document.getElementById("login-email").value.trim();
  var password = document.getElementById("login-password").value.trim();

  if (email === "" || password === "") {
    alert("Please fill in all fields.");
    return false;
  }

  if (!emailPattern.test(email)) {
    alert("Enter a valid email address.");
    return false;
  }

  alert("Login successful ✅");
  return true;
}

// Register
function validateRegister() {
  var name = document.getElementById("reg-name").value.trim();
  var email = document.getElementById("reg-email").value.trim();
  var password = document.getElementById("reg-password").value.trim();
  var confirm = document.getElementById("reg-confirm").value.trim();

  if (name === "" || email === "" || password === "" || confirm === "") {
    alert("All fields are required.");
    return false;
  }

  if (!emailPattern.test(email)) {
    alert("Enter a valid email address.");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }

  if (password !== confirm) {
    alert("Passwords do not match.");
    return false;
  }

  alert("Registration successful 🎉");
  return true;
}

// Contact
function validateContact() {
  var name = document.getElementById("contact-name").value.trim();
  var email = document.getElementById("contact-email").value.trim();
  var message = document.getElementById("contact-message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields.");
    return false;
  }

  if (!emailPattern.test(email)) {
    alert("Enter a valid email address.");
    return false;
  }

  alert("Message sent successfully ✅");
  return true;
}
