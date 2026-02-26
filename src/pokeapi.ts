import { Cache } from "./pokecache.js";
export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    cache: Cache;

    constructor(cacheTimeout: number) {
        this.cache = new Cache(cacheTimeout);
    }

    async fetchLocations(pageURL?: string): Promise<NamedAPIResourceList> {
        let pokeLocations: NamedAPIResourceList = {
            count: 0,
            next: "",
            previous: "",
            results: [],
        };

        if (typeof(pageURL) !== "string") {
            pageURL = `${PokeAPI.baseURL}/location-area/`;
        }

        let cached = this.cache.get<NamedAPIResourceList>(pageURL);
        if (cached !== undefined) {
            pokeLocations = cached;
        } else {
            try {
                const response = await fetch(pageURL);
                if (response.ok) {
                    pokeLocations = await response.json();
                    // @todo Validate pokeLocations
                }
                this.cache.add(pageURL, pokeLocations);
            } catch (error) {
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error);
                }
            }
        }

        return pokeLocations;
    }
}

export type NamedAPIResourceList = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Array<NamedAPIResource>;
}

type NamedAPIResource = {
    name: string;
    url: string;
}
