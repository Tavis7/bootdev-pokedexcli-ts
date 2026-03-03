import { type CLICommand, type State } from "./state.js"

export async function commandDebug(state: State, ...args: Array<string>) {
    if (args.length > 1) {
        console.log("Too many arguments");
    }
    let action: "disable" | "enable" = state.debug ? "disable" : "enable";
    if (args.length == 1) {
        let givenAction = args[0];
        switch (givenAction) {
            case "disable":
            case "enable":
                action = givenAction;
                break;
            default:
                console.log(`Invalid argument: ${givenAction}`);
                return;

        }
    }
    if (action == "enable") {
        state.debug = true;
    } else if (action == "disable") {
        state.debug = false;
    } else {
        let _:never = action;
    }
    console.log(`debug ${action}d`);
}
