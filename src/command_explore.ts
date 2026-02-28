import { type State } from "./state.js";
import { PokedexLocationList } from "./pokeapi.js";

export async function commandExplore(state: State, args: Array<string>) {
    if (args.length != 1) {
        console.log("Exactly one argument is required");
    } else {
        let pokeLocation = await state.pokeapi.fetchLocation(args[0]);
        console.log(pokeLocation);
    }
}
