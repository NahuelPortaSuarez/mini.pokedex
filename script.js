/*
====================================
🚀 Guía para completar el fetch
====================================

1. Usar fetch con la URL de la API y el nombre/número del Pokémon.
    Ejemplo: https://pokeapi.co/api/v2/pokemon/{nombre}

2. Convertir la respuesta a JSON para poder trabajarla en JS.

3. Revisar en la consola qué datos trae el objeto (console.log).

4. Extraer la información que necesiten (nombre, imagen, tipo, etc.).

5. Mostrar esa información en el DOM (innerHTML).
    👉 Consejo: empiecen por mostrar el nombre,
    después agreguen la imagen y otros datos.

6. Manejar errores por si el Pokémon no existe o hay problemas de conexión.
*/
document.addEventListener("DOMContentLoaded", () => {
const input = document.getElementById("pokemonInput");
const button = document.getElementById("buscarBtn");  
const resultado = document.getElementById("resultado");

button.addEventListener("click", ()=> {
    const nombre = input.value.toLowerCase().trim();

    if (nombre === "") {
        resultado.innerHTML = "<p>Por favor, ingresa un nombre o número de Pokémon.</p>";
        return;
    }

fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
  .then((response) => {
  if (!response.ok) {
    throw new Error("Pokémon no encontrado");
  }
  return response.json();
})
  .then((data) => {
   console.log(data);

   const nombrePokemon = data.name.toUpperCase();
   const id = data.id;
   const imagen = data.sprites.front_default;
   const tipos = data.types.map(typeInfo => typeInfo.type.name).join(", ");

   resultado.innerHTML = `
   <div class="fondo img centrador">
     <h2>#${id} - ${nombrePokemon}</h2>
     <img src="${imagen}" alt="${nombrePokemon}">
     <p><strong>Tipo:</strong> ${tipos}</p>
     </div>
    `;     
  })
.catch((error) => {
  resultado.innerHTML = `<div style="color:red">Error al cargar los productos: ${error.message}</div>`;
});
}); 
}); 

const titulo = document.getElementById("lapokedek");
titulo.addEventListener("mouseenter", () => {
  titulo.style.position = "absolute";
  const x =Math.random() * (window.innerWidth - titulo.offsetWidth);
  const y =Math.random() * (window.innerHeight - titulo.offsetHeight);  
  titulo.style.left = `${x}px`;
  titulo.style.top = `${y}px`; 
  titulo.style.position = "absolute";
  titulo.style.transition = "left 0.5s, top 0.5s";
  titulo.style.cursor = "pointer";
});