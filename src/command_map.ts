import { type State } from "./state.js";
import { type PokedexLocationList } from "./pokeapi.js";

function printAndUpdateLocations(state: State, pokeLocations: PokedexLocationList) {
    for (let pokeLocation of pokeLocations.results) {
        console.log(pokeLocation.name);
    }
    state.nextLocationsURL = pokeLocations.next || undefined;
    state.previousLocationsURL = pokeLocations.previous || undefined;
}

export async function commandMap(state: State) {
    if (state.nextLocationsURL !== undefined || state.previousLocationsURL === undefined) {
        let pokeLocations = await state.pokeapi.fetchLocations(state.nextLocationsURL);
        printAndUpdateLocations(state, pokeLocations);
    }
    else {
        console.log("you're on the last page");
    }
}

export async function commandMapb(state: State) {
    if (state.previousLocationsURL !== undefined || state.nextLocationsURL === undefined) {
        let pokeLocations = await state.pokeapi.fetchLocations(state.previousLocationsURL);
        printAndUpdateLocations(state, pokeLocations);
    }
    else {
        console.log("you're on the first page");
    }
}
