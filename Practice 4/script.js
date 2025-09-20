const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

const form = document.getElementById("registerForm");

// Validaciones
function validateName() {
  if (nameInput.value.trim() === "") {
    nameError.textContent = "El nombre es requerido.";
    return false;
  }
  nameError.textContent = "";
  return true;
}

function validateEmail() {
  const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!regex.test(emailInput.value)) {
    emailError.textContent = "Correo invalido.";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function validatePhone() {
  const regex = /^[0-9]{10}$/;
  if (!regex.test(phoneInput.value)) {
    phoneError.textContent = "Telefono debe tener 10 digitos.";
    return false;
  }
  phoneError.textContent = "";
  return true;
}

// Eventos en tiempo real
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);

// Enviar formulario
form.addEventListener("submit", function(e) {
  e.preventDefault(); // evita recargar
  const validName = validateName();
  const validEmail = validateEmail();
  const validPhone = validatePhone();

  if (validName && validEmail && validPhone) {
    alert("Formulario enviado con exito!");
    form.reset();
  }
});
