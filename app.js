const form = document.getElementById("miForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombre").value,
        correo: document.getElementById("correo").value,
        edad: document.getElementById("edad").value
    };

    localStorage.setItem("alumno", JSON.stringify(datos));
    alert("Datos guardados.")
});

window.addEventListener("DOMContentLoaded", function() {
    const guardado = localStorage.getItem("alumno");

    if (guardado !== null) {
        const datos = JSON.parse(guardado);
        document.getElementById("nombre").value = datos.nombre;
        document.getElementById("correo").value = datos.correo;
        document.getElementById("edad").value = datos.edad;
    }
});