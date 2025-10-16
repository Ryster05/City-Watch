// Toggle password visibility (Login page)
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
