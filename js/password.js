
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const form = document.getElementById("passwordGate");
        const passwordInput = document.getElementById("secretPassword");
        const passwordMessage = document.getElementById("passwordMessage");
        const togglePassword = document.getElementById("togglePassword");

        if (!form || !passwordInput) return;

        // A blocked intro may start on the first gesture inside the password field.
        let introPending = false;
        window.LoveEffects?.play("intro").then(result => { introPending = result === false; });
        passwordInput.addEventListener("click", () => {
            if (introPending) window.LoveEffects?.play("intro");
            introPending = false;
        }, { once: true });

        const correctPassword = form.dataset.password || "Mana";
        const nextPage = form.dataset.nextPage || "home.html";

        function showMessage(message, type) {
            if (!passwordMessage) return;

            passwordMessage.textContent = message;
            passwordMessage.className = `form-message ${type}`;
        }

        function togglePasswordVisibility() {
            window.LoveEffects?.play("click");
            const isPassword =
                passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            if (togglePassword) {
                togglePassword.setAttribute(
                    "aria-label",
                    isPassword ? "Hide password" : "Show password"
                );

                togglePassword.innerHTML = isPassword
                    ? '<i class="icon-eye">🙈</i>'
                    : '<i class="icon-eye">👁</i>';
            }
        }

        if (togglePassword) {
            togglePassword.addEventListener(
                "click",
                togglePasswordVisibility
            );
        }

        // Native validation can stop an empty form before it fires submit.
        passwordInput.addEventListener("invalid", () => {
            introPending = false;
            window.LoveEffects?.play("click");
        });

        form.addEventListener("submit", event => {
            event.preventDefault();

            if (form.classList.contains("password-success")) return;
            introPending = false;
            const enteredPassword = passwordInput.value.trim();

            window.LoveEffects?.play(enteredPassword === correctPassword ? "success" : "click");

            if (!enteredPassword) {
                showMessage(
                    "Please enter your secret password.",
                    "error"
                );

                passwordInput.focus();
                return;
            }

            if (enteredPassword === correctPassword) {
                sessionStorage.setItem(
                    "loveGatePassed",
                    "true"
                );

                showMessage(
                    "Welcome to our little world! ❤️",
                    "success"
                );

                form.classList.add("password-success");

                setTimeout(() => {
                    window.location.href = nextPage;
                }, 700);

            } else {
                showMessage(
                    "That's not quite right. Try again, my love. ❤️",
                    "error"
                );

                passwordInput.classList.add("input-shake");
                passwordInput.value = "";
                passwordInput.focus();

                setTimeout(() => {
                    passwordInput.classList.remove("input-shake");
                }, 500);
            }
        });

        passwordInput.addEventListener("input", () => {
            if (passwordMessage) {
                passwordMessage.textContent = "";
                passwordMessage.className = "form-message";
            }
        });
    });
})();
