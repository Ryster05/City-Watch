const logregBox = document.querySelector('.logreg-box');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');

document.addEventListener("DOMContentLoaded", function() {
    //PASSWORD FIELD VISABILITY
    document.getElementById('toggle-password').addEventListener('click', function () {
        const passwordField = document.getElementById('password');
        const icon = this.querySelector('i');

        // PASSWORD TOGGLE - VISABILITY
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            icon.classList.remove('bxs-show');
            icon.classList.add('bxs-hide');
        } else {
            passwordField.type = 'password';
            icon.classList.remove('bxs-hide');
            icon.classList.add('bxs-show');
        }
    });

    // CONFIRM PASSWORD TOGGLE
    document.getElementById('toggle-confirm-password').addEventListener('click', function () {
        const confirmPasswordField = document.getElementById('confirm-password');
        const icon = this.querySelector('i');

        // CONFIRM PASSWORD TOGGLE - VISABILITY
        if (confirmPasswordField.type === 'password') {
            confirmPasswordField.type = 'text';
            icon.classList.remove('bxs-show');
            icon.classList.add('bxs-hide');
        } else {
            confirmPasswordField.type = 'password';
            icon.classList.remove('bxs-hide');
            icon.classList.add('bxs-show');
        }
    });

    // Password match checker
    document.querySelector('.btn').addEventListener('click', function (event) {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (password !== confirmPassword) {
            event.preventDefault(); // Prevents the form submission
            alert("Password is not the same"); // Alert message from browser
        }
    });
});
