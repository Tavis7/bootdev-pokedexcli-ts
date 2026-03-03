import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    io: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | undefined;
    previousLocationsURL: string | undefined;
    debug: boolean;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: Array<string>) => Promise<void>;
};

export function initState(cacheTimeout: number): State {

    let state: State = {
        io: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        commands: getCommands(),
        pokeapi: undefined as unknown as PokeAPI,
        nextLocationsURL: undefined,
        previousLocationsURL: undefined,
        debug: false,
    };

    state.pokeapi = new PokeAPI(cacheTimeout, state);

    return state;
}
