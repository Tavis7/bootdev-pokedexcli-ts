import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    io: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | undefined;
    previousLocationsURL: string | undefined;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: Array<string>) => Promise<void>;
};

export function initState(cacheTimeout: number): State {

    return {
        io: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > "
        }),
        commands: getCommands(),
        pokeapi: new PokeAPI(cacheTimeout),
        nextLocationsURL: undefined,
        previousLocationsURL: undefined,
    }
}
