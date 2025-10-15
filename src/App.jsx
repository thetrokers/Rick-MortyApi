import { useState } from "react";
import "./App.css";
import imagenRickMorty from "./img/rick-morty.png";
import Characters from "./Components/Characters";

const App = () => {
  //Agregamos un estado para almacenar los datos de personajes
  const [characters, setCharacters] = useState(null);
  //para la info de la paginación
  const [info, setInfo] = useState(null);

  const reqApi = async (url) => {
    //Realizamos la peticion fetch
    const api = await fetch(url || "https://rickandmortyapi.com/api/character");
    const data = await api.json();
    //Recuperamos los personajes

    setCharacters(data.results);
    setInfo(data.info);
  };

  return (
    <div className="App">
      <header>
        <h1 className="title">Rick & Morty</h1>

        {characters ? (
          <Characters
            characters={characters}
            setCharacters={setCharacters}
            info={info}
            reqApi={reqApi}
          />
        ) : (
          <>
            <img src={imagenRickMorty} alt="RickMorty" className="img-home" />
            <br></br>

            <button onClick={() => reqApi()} className="btn-search">
              Buscar Personajes
            </button>
          </>
        )}
      </header>
    </div>
  );
};

export default App;
