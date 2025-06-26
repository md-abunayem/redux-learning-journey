function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  const terms = document.getElementById("terms").checked;
  const error = document.getElementById("error");

  // Reset error message
  error.textContent = "";

  // Name validation
  if (name === "") {
    error.textContent = "Name is required.";
    return false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    error.textContent = "Enter a valid email address.";
    return false;
  }

  // Password validation
  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }

  if (password !== confirm) {
    error.textContent = "Passwords do not match.";
    return false;
  }

  // Terms checkbox validation
  if (!terms) {
    error.textContent = "You must accept the terms.";
    return false;
  }

  // If all checks pass
  alert("Form submitted successfully!");
  return true; // allow form to submit
}
