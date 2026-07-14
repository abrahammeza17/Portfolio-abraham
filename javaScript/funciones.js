// ============================
// BOTÓN LOAD MORE
// ============================

const boton = document.querySelector("#loadMore");

boton.addEventListener("click", () => {
    alert("Thanks for your interest! I'm currently working on new projects. Check back soon! 🚀");
});


// ============================
// FILTROS DE PROYECTOS
// ============================

const botones = document.querySelectorAll(".filtros button");
const tarjetas = document.querySelectorAll(".card-link");

botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        // Cambia el botón activo

        botones.forEach((b) => {
            b.classList.remove("active");
        });

        boton.classList.add("active");

        // Categoría seleccionada

        const filtro = boton.dataset.filter;

        // Recorremos todas las tarjetas

        tarjetas.forEach((tarjeta) => {

            const categoria = tarjeta.dataset.category;

            // Mostrar todas

            if (filtro === "all") {

                tarjeta.style.display = "block";

                setTimeout(() => {
                    tarjeta.classList.remove("oculta");
                }, 10);

            }

            // Mostrar las de la categoría

            else if (categoria.includes(filtro)) {

                tarjeta.style.display = "block";

                setTimeout(() => {
                    tarjeta.classList.remove("oculta");
                }, 10);

            }

            // Ocultar las demás
            
            else {

                tarjeta.classList.add("oculta");

                setTimeout(() => {
                    tarjeta.style.display = "none";
                }, 350);

            }

        });

    });

});