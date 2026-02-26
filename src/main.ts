import { startREPL } from "./repl.js"
import { initState } from "./state.js"
import { PokeAPI } from "./pokeapi.js"

function main() {
    let state = initState(5 * 60 * 1000);
    startREPL(state);
}

main();
