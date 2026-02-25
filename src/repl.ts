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
export function startREPL() {
    let io = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "> "
    });
    io.prompt();

    function handleInput(input:string) {
        let words = cleanInput(input);
        if (words.length > 0) {
            console.log(`Your command was: ${words[0]}`);
        }
        io.prompt();
    }

    io.on("line", handleInput)
}
