import { type State } from "./state.js"

export async function commandInspect(state: State, ...args: Array<string>) {
    if (args.length != 1) {
        console.log("Exactly one argument is required");
    } else {
        let pokemonName = args[0];
        let pokemon = state.pokedex[pokemonName];
        if (pokemon === undefined) {
            console.log(`${pokemonName} is not in the pokedex`);
        } else {
            if (state.debug) {
                console.log(pokemon);
            }
            console.log(`Name: ${pokemon.name}`);
            console.log(`Height: ${pokemon.height}`);
            console.log(`Weight: ${pokemon.weight}`);
            console.log("Stats:");
            let indent = "    ";
            if (state.debug) {
                console.log(pokemon.stats);
            }
            for (let stat of pokemon.stats) {
                console.log(`${indent}- ${stat.stat.name}: ${stat.base_stat}`);
            }
            console.log("Types:");
            for (let type of pokemon.types) {
                console.log(`${indent}- ${type.type.name}`);
            }
        }
    }
}
