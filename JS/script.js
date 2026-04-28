let reservas = {}; 
let selectedDate = null;

// =====================
// MOSTRAR TURNOS
// =====================
function mostrarTurnos(turnos) {
    const contenedor = document.getElementById("turnos-container");
    contenedor.innerHTML = "";

    turnos.sort((a, b) => a.hora.localeCompare(b.hora));

    turnos.forEach(turno => {
        const div = document.createElement("div");
        div.classList.add("turno");

        const texto = document.createElement("p");
        texto.textContent = turno.hora;

        const boton = document.createElement("button");

        const yaReservado =
            selectedDate &&
            reservas[selectedDate]?.includes(turno.hora);

        boton.textContent = yaReservado ? "Ocupado" : "Reservar";
        boton.disabled = yaReservado;

        if (yaReservado) {
            div.style.opacity = "0.5";
        }

        boton.addEventListener("click", () => {

            if (!selectedDate) {
                Swal.fire({
                    icon: "warning",
                    title: "Seleccioná una fecha primero"
                });
                return;
            }

            if (!reservas[selectedDate]) {
                reservas[selectedDate] = [];
            }

            const yaReservado =
                reservas[selectedDate].includes(turno.hora);

            if (yaReservado) return;

            reservas[selectedDate].push(turno.hora);

            Swal.fire({
                icon: "success",
                title: "Reserva confirmada",
                text: `Turno ${turno.hora} reservado para ${selectedDate}`
            });

            actualizarReservas();
            mostrarTurnos(turnos);
        });

        div.appendChild(texto);
        div.appendChild(boton);
        contenedor.appendChild(div);
    });
}

// =====================
// ACTUALIZAR RESERVAS
// =====================
function actualizarReservas() {
    const lista = document.getElementById("reservas-lista");
    const contador = document.getElementById("contador");

    lista.innerHTML = "";

    if (!selectedDate || !reservas[selectedDate]) {
        contador.textContent = "Reservas: 0";
        return;
    }

    reservas[selectedDate].forEach((hora, index) => {
        const li = document.createElement("li");
        li.textContent = `Fecha ${selectedDate} - ${hora}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";

        btnEliminar.addEventListener("click", () => {
            reservas[selectedDate].splice(index, 1);

            Swal.fire({
                icon: "info",
                title: "Reserva eliminada"
            });

            actualizarReservas();
            mostrarTurnos(turnosGlobal);
        });

        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });

    contador.textContent =
        `Reservas: ${reservas[selectedDate]?.length || 0}`;
}

// =====================
// PIKADAY
// =====================
const picker = new Pikaday({
    field: document.getElementById("datepicker"),
    format: "DD/MM/YYYY",
    onSelect: function (date) {
        selectedDate = date.toISOString().split("T")[0];

        actualizarReservas();
        mostrarTurnos(turnosGlobal);
    }
});

// =====================
// FETCH
// =====================
let turnosGlobal = [];

fetch("data.json")
    .then(res => res.json())
    .then(data => {
        turnosGlobal = data;
        mostrarTurnos(turnosGlobal);
    });