let convocados = [];



  document.getElementById("agregar").onclick = function() {
    let nombre = document.getElementById("jugador").value;
    let posicion = document.getElementById("posicion").value;
  
    if (nombre !== "") {
      convocados.push({ nombre: nombre, posicion: posicion });
      document.getElementById("jugador").value = ""; 
    }
  };
  


document.getElementById("limpiar").onclick = function() {
  convocados = []; 
  document.getElementById("convocados").innerHTML = ""; 
};


document.getElementById("finalizar").onclick = function() {

  document.getElementById("arqueros").innerHTML = "";
  document.getElementById("defensores").innerHTML = "";
  document.getElementById("volantes").innerHTML = "";
  document.getElementById("delanteros").innerHTML = "";

 
  for (let i = 0; i < convocados.length; i++) {
    let jugador = document.createElement("li");
    jugador.textContent = convocados[i].nombre;

    if (convocados[i].posicion === "arquero") {
      document.getElementById("arqueros").appendChild(jugador);
    } else if (convocados[i].posicion === "defensor") {
      document.getElementById("defensores").appendChild(jugador);
    } else if (convocados[i].posicion === "volante") {
      document.getElementById("volantes").appendChild(jugador);
    } else if (convocados[i].posicion === "delantero") {
      document.getElementById("delanteros").appendChild(jugador);
    }
  }
};

