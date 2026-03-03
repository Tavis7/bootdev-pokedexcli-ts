import { type State } from "./state.js";
import { PokedexLocationList } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: Array<string>) {
    if (args.length != 1) {
        console.log("Exactly one argument is required");
    } else {
        let locationName = args[0];
        console.log(`Exploring ${locationName}...`);
        let pokeLocation = await state.pokeapi.fetchLocation(locationName);
        //console.log(pokeLocation);
        if (pokeLocation === undefined) {
            console.log(`Are you sure ${locationName} is a real area?`);
        } else {
            for (let encounter of pokeLocation.pokemon_encounters) {
                console.log(` - ${encounter.pokemon.name}`);
            }
        }
    }
}
