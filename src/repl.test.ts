import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
    {
        input: "   hello  world   ",
        expected: ["hello", "world"],
    },
    {
        input: "   HELLO  World   ",
        expected: ["hello", "world"],
    },
    {
        input: "   hello \t world   ",
        expected: ["hello", "world"],
    },
    {
        input: "\n\n   hello \t world   ",
        expected: ["hello", "world"],
    },
    {
        input: "\n\nhello\tworld\t\n",
        expected: ["hello", "world"],
    },
    {
        input: "\n\n    \t    ",
        expected: [],
    },
])("cleanInput($input)", ({input, expected}) => {
        test(`Expected: ${expected}`, () => {
            const actual = cleanInput(input);
            expect(actual).toHaveLength(expected.length);
            for (const i in expected) {
                expect(actual[i]).toBe(expected[i]);
            }
        });
    });
