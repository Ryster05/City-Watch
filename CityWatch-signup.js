// Toggle password visibility
const toggles = document.querySelectorAll(".toggle-password");

toggles.forEach(toggle => {
  toggle.addEventListener("click", () => {
    const inputId = toggle.getAttribute("data-target");
    const input = document.getElementById(inputId);

    // Toggle input type
    const type = input.getAttribute("type") === "password" ? "text" : "password";
    input.setAttribute("type", type);

    // Toggle icon style
    toggle.classList.toggle("bx-show");
    toggle.classList.toggle("bx-hide");
  });
});

// Password match check
const form = document.querySelector("form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

// Create error message span
const errorMsg = document.createElement("small");
errorMsg.style.color = "red";
errorMsg.style.display = "none";
errorMsg.textContent = "Passwords do not match.";
confirmPassword.insertAdjacentElement("afterend", errorMsg);

form.addEventListener("submit", (e) => {
  if (password.value !== confirmPassword.value) {
    e.preventDefault(); // Stop form submission
    errorMsg.style.display = "block";
  } else {
    errorMsg.style.display = "none";
  }
});
