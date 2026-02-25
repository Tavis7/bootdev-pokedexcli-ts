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


import readline from "node:readline"
import { getCommands } from "./commands.js"
export function startREPL() {
    let io = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "> "
    });

    io.prompt();

    let commands = getCommands();

    function handleInput(input:string) {
        let words = cleanInput(input);
        if (words.length > 0) {
            let command = commands[words[0]];
            if (command != undefined) {
                command.callback(commands);
            }
            else {
                console.log("Unknown command");
            }
        }
        io.prompt();
    }

    io.on("line", handleInput)
}
