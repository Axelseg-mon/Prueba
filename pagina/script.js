document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita recargar la página

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  // Login de prueba (puedes cambiar las credenciales)
  const usuarioValido = "axel@ejemplo.com";
  const passwordValida = "123456";

  if (email === usuarioValido && password === passwordValida) {
    mensaje.style.color = "green";
    mensaje.textContent = "Bienvenido, acceso correcto";
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "Usuario o contraseña incorrectos";
  }
});
