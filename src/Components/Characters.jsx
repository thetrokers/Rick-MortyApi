import React from "react";

const Characters = ({ characters, setCharacters, info, reqApi }) => {
  //Función para resetear los personajes
  const resetCharacters = () => {
    setCharacters(null);
  };

  // funcion pag anteriror
  const anterior = () => {
    if (info?.prev) {
      reqApi(info.prev);
    }
  };

  // Funcion pag siguiente
  const siguiente = () => {
    if (info?.next) {
      reqApi(info.next);
    }
  };

  // funcion para crear botones de paginacion

  const pageNumbers = info?.pages
    ? Array.from({ length: info.pages }, (_, i) => i + 1)
    : [];

  // funcion para buscar personajes por nombre

  const handleSearch = async (e) => {
    const name = e.target.value.trim();

    if (name === "") {
      // si esta vacio resetea a todos los personajes
      reqApi("https://rickandmortyapi.com/api/character");
      return;
    }

    try {
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/?name=${name}`
      );

      if (!res.ok) {
        // si no hay resultados, limpia la lista
        setCharacters([]);
        return;
      }

      const data = await res.json();
      setCharacters(data.results);
    } catch (error) {
      console.error("Error al buscar personaje:", error);
      setCharacters([]); // cualquier otro error inesperado mejor limpia la lista
    }
  };

  return (
    <div className="characters">
      <div>Personajes</div>
      <span className="back-home" onClick={resetCharacters}>
        Volver al inicio
      </span>
      <br></br>
      <div className="controls">
        {info?.prev && (
          <button onClick={anterior} className="btn-search">
            Anterior
          </button>
        )}

        {info?.next && (
          <button onClick={siguiente} className="btn-search">
            Siguiente
          </button>
        )}
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Buscar personaje por nombre"
          onChange={handleSearch}
        />
      </div>

      <div className="container-characters">
        {characters.map((character, index) => (
          <div className="character-container" key={index}>
            <div>
              <img src={character.image} alt={character.name} />
            </div>
            <div>
              <h3>{character.name}</h3>
              <h6>
                {character.status === "Alive" ? (
                  <>
                    <span className="alive" />
                    Alive
                  </>
                ) : (
                  <>
                    <span className="dead" />
                    Dead
                  </>
                )}
              </h6>
              <h6>
                <p>
                  <span className="text-gray">Especie:</span>
                  <span>{character.species}</span>
                </p>
              </h6>
              <h6>
                <p>
                  <span className="text-gray">Tipo:</span>
                  <span>{character.type || "Desconocido"}</span>
                </p>
              </h6>
              <h6>
                <p>
                  <span className="text-gray">Genero:</span>
                  <span>{character.gender}</span>
                </p>
              </h6>
              <h6>
                <p>
                  <span className="text-gray">Origen:</span>
                  <span>{character.origin.name}</span>
                </p>
              </h6>
              <h6>
                <p>
                  <span className="text-gray"> Locación:</span>
                  <span>{character.location.name}</span>
                </p>
              </h6>
            </div>
          </div>
        ))}
      </div>
      <div className="page-buttons">
        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() =>
              reqApi(`https://rickandmortyapi.com/api/character/?page=${num}`)
            }
            className="btn-page"
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Characters;
