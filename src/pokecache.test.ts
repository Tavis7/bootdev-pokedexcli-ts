import { Cache } from "./pokecache.js";
import { expect, test } from "vitest";

test.concurrent.each([
    {
        key: "abc",
        val: "abc-val",
        interval: 50,
    },
    {
        key: "http://example.com/",
        val: "example value",
        interval: 100,
    },
])("Test caching $interval ms", async ({key, val, interval}) => {
        const cache = new Cache(interval);

        cache.add(key, val);
        const cached = cache.get(key);
        expect(cached).toBe(val);

        await new Promise((resolve) => setTimeout(resolve, interval / 2));
        const waited = cache.get(key);
        expect(waited).toBe(val);

        await new Promise((resolve) => setTimeout(resolve, interval * 2));
        const reaped = cache.get(key);
        expect(reaped).toBe(undefined);

        cache.stopReapLoop();
    });
