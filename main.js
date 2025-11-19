const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    togglePassword.innerHTML =
        type === "password"
            ? '<i class="far fa-eye-slash"></i>'
            : '<i class="far fa-eye"></i>';
});


const togglePasswordConfirm = document.getElementById("togglePasswordConfirm");
const passwordConfirmInput = document.getElementById("passwordConfirm");

togglePasswordConfirm.addEventListener("click", () => {
    const type = passwordConfirmInput.getAttribute("type") === "password" ? "text" : "password";
    passwordConfirmInput.setAttribute("type", type);

    togglePasswordConfirm.innerHTML =
        type === "password"
            ? '<i class="far fa-eye-slash"></i>'
            : '<i class="far fa-eye"></i>';
});