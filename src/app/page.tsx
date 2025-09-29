'use client';
import React from "react";
import Image from "next/image";

export default function Home() {
  const [pokemons, setPokemons] = React.useState<Array<any>>([]);
  React.useEffect(() => {
    async function fetchApi() {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20&offset=0", {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      // Para cada pokemon, buscar detalhes na url
      const details = await Promise.all(
        data.results.map(async (pokemon: { name: string; url: string }) => {
          const res = await fetch(pokemon.url);
          const detail = await res.json();
          return {
            name: pokemon.name,
            url: pokemon.url,
            id: detail.id,
            sprite: detail.sprites.front_default,
            types: detail.types.map((t: any) => t.type.name),
            abilities: detail.abilities.map((a: any) => a.ability.name),
            base_experience: detail.base_experience,
            height: detail.height,
          };
        })
      );
      setPokemons(details);
    }
    fetchApi();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-5xl">
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.name}
            className="bg-white rounded-xl shadow-lg flex flex-col items-center p-6 hover:scale-105 transition-transform border border-gray-200"
          >
            <Image
              src={pokemon.sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
              alt={pokemon.name}
              width={96}
              height={96}
              className="mb-4"
            />
            <div className="w-full flex flex-col gap-2">
              <div className="bg-yellow-100 rounded p-2 flex flex-col items-center">
                <h2 className="text-lg font-bold capitalize text-gray-800">{pokemon.name}</h2>
              </div>
              <div className="bg-green-100 rounded p-2 flex flex-col items-center text-xs text-gray-700">
                <span>Experiência: <span className="font-semibold">{pokemon.base_experience}</span></span>
                <span>Altura: <span className="font-semibold">{pokemon.height}</span></span>
              </div>
              <div className="bg-blue-100 rounded p-2 flex flex-col items-center">
                <span className="font-semibold text-xs text-blue-800 mb-1">Tipos:</span>
                <div className="flex gap-2 flex-wrap justify-center">
                  {pokemon.types.map((type: string) => (
                    <span key={type} className="px-2 py-1 bg-blue-200 rounded text-xs font-semibold capitalize">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-purple-100 rounded p-2 flex flex-col items-center">
                <span className="font-semibold text-xs text-purple-800 mb-1">Habilidades:</span>
                <div className="flex gap-2 flex-wrap justify-center">
                  {pokemon.abilities.map((ab: string) => (
                    <span key={ab} className="px-2 py-1 bg-purple-200 rounded text-xs font-semibold capitalize">
                      {ab}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
