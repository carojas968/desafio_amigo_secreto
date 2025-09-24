let amigos =[]; 

// Capturar el valor del input y añadirlo a la lista
function agregarAmigo() {
  const input = document.getElementById("amigo"); // obtenemos el input
  const nombre = input.value.trim(); // valor del input sin espacios extras

  if (nombre === "") {
    alert("Por favor escribe un nombre válido.");
    return;
  }
    // Guardar en el arreglo
  amigos.push(nombre);

    // Mostrar en la lista de la página
  actualizarLista();

  

}

// Actualizar la lista visible de amigos
function actualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpiar lista antes de volver a llenarla

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Agrega al menos un nombre antes de sortear.");
    return;
  }

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "<li>🎉 El amigo secreto es: <strong>" 
                        + amigos[Math.floor(Math.random() * amigos.length)] 
                        + "</strong></li>";
}



// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
