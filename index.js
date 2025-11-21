async function getPokemon(name) {
    try { const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
          if (!response.ok) { throw new Error('This Pokemon can not be found.');
          }
          const pokemon = await response.json();
           console.log("Nombre:", pokemon.name);
           console.log("Altura:", pokemon.height);
           console.log("Peso:", pokemon.weight);
           console.log("Habilidades:");
           pokemon.abilities.forEach(i =>
                 console.log(" -", i.ability.name)
                          
                );

    } catch (error) {
          console.error('Error fetching Pokemon data:', error);
          throw error;
    }
          }
         getPokemon('espeon');

         