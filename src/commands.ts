import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { commandDebug } from "./command_debug.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        map: {
            name: "map",
            description: "Lists the next page of location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Lists the previous page of location areas",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Lists the pokemon found in an area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Tries to catch a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspects a pokemon's stats",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists the pokemon you've caught",
            callback: commandPokedex,
        },
        debug: {
            name: "debug",
            description: "Enables and disables debug information",
            callback: commandDebug,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
    };
}
