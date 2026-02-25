export function cleanInput(input: string): Array<string> {
    let output:Array<string> = []
    let words = input.split(/\s+/);
    for (let word of words) {
        if (word.length > 0) {
            output.push(word);
        }
    }
    return output;
}
