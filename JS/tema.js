document.addEventListener("DOMContentLoaded", function () {
    const botonTema = document.getElementById("boton-tema");
    const temaGuardado = localStorage.getItem("tema");

    if (temaGuardado === "claro") {
        document.body.classList.add("modo-claro");
    } else {
        document.body.classList.add("modo-oscuro");
    }

    botonTema.addEventListener("click", function () {
        if (document.body.classList.contains("modo-oscuro")) {
            document.body.classList.remove("modo-oscuro");
            document.body.classList.add("modo-claro");
            localStorage.setItem("tema", "claro");
        } else {
            document.body.classList.remove("modo-claro");
            document.body.classList.add("modo-oscuro");
            localStorage.setItem("tema", "oscuro");
        }
    });
});