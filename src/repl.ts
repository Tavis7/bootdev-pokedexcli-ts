export function cleanInput(input: string): Array<string> {
    let output:Array<string> = []
    let words = input.split(/\s+/);
    for (let word of words) {
        if (word.length > 0) {
            output.push(word.toLowerCase());
        }
    }
    return output;
}


import { type State } from "./state.js";

export function startREPL(state: State) {

    state.io.prompt();

    async function handleInput(input:string) {
        let words = cleanInput(input);
        if (words.length > 0) {
            let command = state.commands[words[0]];
            if (command != undefined) {
                await command.callback(state, ...words.slice(1));
            }
            else {
                console.log("Unknown command");
            }
        }
        state.io.prompt();
    }

    state.io.on("line", handleInput)
    state.io.on("close", () => {if (!state.quitting) {console.log()}; process.exit();});
}
