const nombreEstudiante = document.getElementById("nombreEstudiante")
const correoElectronico = document.getElementById("Correo Electronico")
const Password = document.getElementById("Password")
const btnEnviarEstudiante = document.getElementById("btnEnviarEstudiante")
//Primero llamar los IDs del html

let estudiatesList = JSON.parse(localStorage.getItem("keyUsuarios")) || [] 
//Se declara la lista el JSON.parse para convertir 

btnEnviarEstudiante.addEventListener("click", function () {

    if (
        nombreEstudiante.value === "" ||
        correoElectronico.value === "" ||
        Password.value === ""
    ) {
        alert("Están vacíos, debes llenar los demás");
        return;
    }

    const Estudiante = {
        nombreEstudiante: nombreEstudiante.value,
        correoElectronico: correoElectronico.value,
        Password: Password.value
    };

    estudiantesList.push(Estudiante);
    localStorage.setItem("keyUsuarios", JSON.stringify(estudiantesList));

    nombreEstudiante.value = "";
    correoElectronico.value = "";
    Password.value = "";

});


