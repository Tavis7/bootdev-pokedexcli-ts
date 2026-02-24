export function cleanInput(input: string): Array<string> {
    let output:Array<string> = []
    let words = input.split(" ");
    for (let word of words) {
        word = word.trim();
        if (word.length > 0) {
            output.push(word);
        }
    }
    return output
}
