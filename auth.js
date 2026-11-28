
"use strict";

// =====================================
// PASSWORD VISIBILITY
// =====================================

document.querySelectorAll("[data-toggle-password]").forEach(button => {
    button.addEventListener("click", () => {
        const inputId = button.dataset.togglePassword;
        const input = document.getElementById(inputId);

        if (!input) return;

        const showingPassword = input.type === "text";

        input.type = showingPassword ? "password" : "text";

        button.innerHTML = showingPassword
            ? '<i class="bi bi-eye"></i>'
            : '<i class="bi bi-eye-slash"></i>';

        button.setAttribute(
            "aria-label",
            showingPassword ? "Show password" : "Hide password"
        );
    });
});


// =====================================
// MESSAGE DISPLAY
// =====================================

function showAuthMessage(message, type = "info") {
    const messageBox = document.getElementById("authMessage");

    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = `auth-message show ${type}`;
}


// =====================================
// REGISTRATION VALIDATION
// =====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Reset previous custom validation.
        confirmPassword.setCustomValidity("");

        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity("Passwords do not match.");
        }

        registerForm.classList.add("was-validated");

        if (!registerForm.checkValidity()) {
            showAuthMessage(
                "Please check the highlighted fields and correct the errors.",
                "error"
            );

            registerForm.reportValidity();
            return;
        }

        showAuthMessage(
            "Your registration form is valid. Firebase Authentication has not been connected yet, so your account has not been created.",
            "info"
        );
    });

    confirmPassword.addEventListener("input", () => {
        confirmPassword.setCustomValidity("");
    });

    password.addEventListener("input", () => {
        confirmPassword.setCustomValidity("");
    });
}


// =====================================
// LOGIN VALIDATION
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        loginForm.classList.add("was-validated");

        if (!loginForm.checkValidity()) {
            showAuthMessage(
                "Please enter a valid email address and password.",
                "error"
            );

            loginForm.reportValidity();
            return;
        }

        showAuthMessage(
            "Your login form is valid. Firebase Authentication has not been connected yet, so you have not been signed in.",
            "info"
        );
    });
}
