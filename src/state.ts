import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
export type State = {
    io: Interface;
    commands: Record<string, CLICommand>;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => void;
};

export function initState(): State {
    return {
        io: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "> "
        }),
        commands: getCommands(),
    }
}
