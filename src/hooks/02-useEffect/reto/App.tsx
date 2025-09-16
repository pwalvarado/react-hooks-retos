import React, { useState } from "react";

// Consejo: Define una interfaz para la estructura de datos que esperas de la API.
interface Pokemon {
  name: string;
  sprites: {
    front_default: string;
  };
}

export default function PokemonReto(): React.ReactElement {
  // Consejo: Usa la interfaz Pokemon para tipar tu estado.
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  // TODO: fetch de https://pokeapi.co/api/v2/pokemon/pikachu
  // Guardar en estado y mostrar nombre e imagen

  return (
    <div>
      <h1>Pokemon</h1>
      {/* TODO: mostrar datos */}
    </div>
  );
}
