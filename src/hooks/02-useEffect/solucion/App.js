import { useState, useEffect } from "react";

export default function PokemonSolucion() {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
      .then(r => r.json())
      .then(setPokemon);
  }, []);

  if (!pokemon) return <p>Cargando...</p>;

  return (
    <div>
      <h1>{pokemon.name}</h1>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
    </div>
  );
}
