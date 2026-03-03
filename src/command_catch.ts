import { type State } from "./state.js";
import { Pokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: Array<string>) {
    if (args.length != 1) {
        console.log("Exactly one argument is required");
    } else {
        let pokemonName = args[0];
        console.log(`Throwing a Pokeball at ${pokemonName}...`);
        let pokemon = await state.pokeapi.fetchPokemon(pokemonName);
        if (pokemon === undefined) {
            console.log(`Are you sure ${pokemonName} is a pokemon?`)
        } else {
            let randomNumber = Math.random();
            if (state.debug) {
                console.log(`Experience: ${pokemon.base_experience}`);
                console.log(`Random: ${randomNumber}`);
            }
            if (randomNumber * randomNumber * pokemon.base_experience < 5) {
                console.log(`Caught ${pokemon.name}`);
                state.pokedex[pokemon.name] = pokemon;
            } else {
                console.log(`${pokemon.name} got away`);
            }
        }
    }
}
