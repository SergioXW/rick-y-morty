const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");

let personajes = [];

fetch("https://rickandmortyapi.com/api/character")
  .then(respuesta => respuesta.json())
  .then(datos => {

    personajes = datos.results;
    mostrarPersonajes(personajes);

  });

function mostrarPersonajes(lista){

  contenedor.innerHTML = "";

  lista.forEach(personaje => {

    contenedor.innerHTML += `
      <div class="card">
        <img src="${personaje.image}">
        <h2>${personaje.name}</h2>
        <p><strong>Estado:</strong> ${personaje.status}</p>
        <p><strong>Especie:</strong> ${personaje.species}</p>
      </div>
    `;

  });

}

buscador.addEventListener("input", () => {

  const texto = buscador.value.toLowerCase();

  const filtrados = personajes.filter(personaje =>
    personaje.name.toLowerCase().includes(texto)
  );

  mostrarPersonajes(filtrados);

});
