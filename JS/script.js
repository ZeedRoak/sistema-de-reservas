let reservas = [];

// =====================
// MOSTRAR TURNOS
// =====================
function mostrarTurnos(turnos){
    const contenedor = document.getElementById("turnos-container");
    contenedor.innerHTML = "";

    turnos.sort((a, b) => a.hora.localeCompare(b.hora));

    turnos.forEach(turno => {
        const div = document.createElement("div");
        div.classList.add("turno");

        const texto = document.createElement("p");
        texto.textContent = turno.hora;

        const boton = document.createElement("button");
        boton.textContent = "Reservar";

        boton.addEventListener("click", () => {

            const yaReservado = reservas.some(r => r.hora === turno.hora);

            if (yaReservado) {
                Swal.fire({
                    icon: 'error',
                    title: 'Turno duplicado',
                    text: 'Ese turno ya está reservado'
                });
                return;
            }

            reservas.push(turno);

            Swal.fire({
                icon: 'success',
                title: 'Reserva confirmada',
                text: `Turno ${turno.hora} reservado correctamente`
            });

            actualizarReservas();
        });

        div.appendChild(texto);
        div.appendChild(boton);
        contenedor.appendChild(div);
    });
}

// =====================
// ACTUALIZAR RESERVAS
// =====================
function actualizarReservas(){
    const lista = document.getElementById("reservas-lista");
    const contador = document.getElementById("contador");

    lista.innerHTML = "";

    reservas.forEach((r, index) => {
        const li = document.createElement("li");
        li.textContent = `Turno: ${r.hora}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";

        btnEliminar.addEventListener("click", () => {

            reservas.splice(index, 1);

            Swal.fire({
                icon: 'info',
                title: 'Reserva eliminada',
                text: `Turno ${r.hora} eliminado`
            });

            actualizarReservas();
        });

        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });

    contador.textContent = `Reservas: ${reservas.length}`;
}

// =====================
// FETCH
// =====================
fetch("data.json")
  .then(res => res.json())
  .then(data => mostrarTurnos(data));