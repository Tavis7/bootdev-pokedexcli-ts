import { type State } from "./state.js";

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");
    state.quitting = true;
    state.io.close();
    process.exit(0);
}
