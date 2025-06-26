function validatePassword() {
  const password = document.getElementById("password").value;

  const lengthCheck = password.length >= 8;
  const uppercaseCheck = /[A-Z]/.test(password);
  const lowercaseCheck = /[a-z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  document.getElementById("length").textContent = `${
    lengthCheck ? "✅" : "❌"
  } Minimum 8 characters
  `;
  document.getElementById("uppercase").textContent = `${
    uppercaseCheck ? "✅" : "❌"
  } At Least one uppercase latter
  `;
  document.getElementById("lowercase").textContent = `${
    lowercaseCheck ? "✅" : "❌"
  } At Least one lowercase latter
  `;
  document.getElementById("number").textContent = `${
    numberCheck ? "✅" : "❌"
  } At Least one number 
  `;
  document.getElementById("special").textContent = `${
    specialCheck ? "✅" : "❌"
  } At Least one special character 
  `;
  const result = document.getElementById("result");

  if (lengthCheck && uppercaseCheck && lowercaseCheck && numberCheck && specialCheck) {
    result.textContent = "✅ Password is valid!";
    result.className = "valid";
  } else {
    result.textContent = "❌ Password is not valid. Please fix the above requirements.";
    result.className = "invalid";
  }
}
