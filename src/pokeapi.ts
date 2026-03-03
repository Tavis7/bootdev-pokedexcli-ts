import { Cache } from "./pokecache.js";
import { State } from "./state.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    cache: Cache;
    state: State;

    constructor(cacheTimeout: number, state: State) {
        this.cache = new Cache(cacheTimeout);
        this.state = state;
    }

    async fetchLocations(pageURL?: string): Promise<PokedexLocationList> {
        let pokeLocations: PokedexLocationList = {
            count: 0,
            next: "",
            previous: "",
            results: [],
        };

        if (typeof(pageURL) !== "string") {
            pageURL = `${PokeAPI.baseURL}/location-area/`;
        }

        let cached = this.cache.get<PokedexLocationList>(pageURL);
        if (cached !== undefined) {
            if (this.state.debug) {
                console.log(`Got ${pageURL} from cache`);
            }
            pokeLocations = cached;
        } else {
            if (this.state.debug) {
                console.log(`Fetching ${pageURL}`);
            }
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

    async fetchLocation(locationName: string): Promise<PokedexLocation> {
        let pokeLocation: PokedexLocation = {
            id: -1,
            name: "",
            game_index: -1,
            encounter_method_rates: [],
            location: {
                name: "",
                url: undefined,
            },
            names: [],
            pokemon_encounters: [],
        };

        let pageURL = `${PokeAPI.baseURL}/location-area/${locationName}`;

        let cached = this.cache.get<PokedexLocation>(pageURL);
        if (cached !== undefined) {
            if (this.state.debug) {
                console.log(`Got ${pageURL} from cache`);
            }
            pokeLocation = cached;
        } else {
            if (this.state.debug) {
                console.log(`Fetching ${pageURL}`);
            }
            try {
                const response = await fetch(pageURL);
                if (response.ok) {
                    pokeLocation = await response.json();
                    // @todo Validate pokeLocations
                }
                this.cache.add(pageURL, pokeLocation);
            } catch (error) {
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error);
                }
            }
        }

        return pokeLocation;
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        let pokemon: Pokemon = {
            id: 0,
            name: "",
            base_experience: 0,
            height: 0,
            is_default: false,
            order: 0,
            weight: 0,
            abilities: [],
            forms: {
                name: "",
                url: undefined,
            },
            game_indices: [],
            held_items: [],
            location_area_encounters: "",
            moves: [],
            past_types: [],
            past_abilitys: [],
            past_stats: [],
            sprites: {
                front_default: "",
                front_shiny: "",
                front_female: "",
                front_shiny_female: "",
                back_default: "",
                back_shiny: "",
                back_female: "",
                back_shiny_female: "",
            },
            cries: {
                latest: "",
                legacy: "",
            },
            species: {
                name: "",
                url: undefined,
            },
            stats: [],
            types: [],
        };

        let pageURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

        let cached = this.cache.get<Pokemon>(pageURL);
        if (cached !== undefined) {
            if (this.state.debug) {
                console.log(`Got ${pageURL} from cache`);
            }
            pokemon = cached;
        } else {
            if (this.state.debug) {
                console.log(`Fetching ${pageURL}`);
            }
            try {
                const response = await fetch(pageURL);
                if (response.ok) {
                    pokemon = await response.json();
                    // @todo Validate pokeLocations
                }
                this.cache.add(pageURL, pokemon);
            } catch (error) {
                if (error instanceof Error) {
                    console.log(error.message)
                } else {
                    console.log(error);
                }
            }
        }

        return pokemon;
    }
}

export type PokedexLocationList = NamedAPIResourceList<Location>;
export type PokedexLocation = LocationArea;

type NamedAPIResourceList<T extends NamedAPIResource<ResourceEndpoints>> = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Array<T>;
}

type NamedAPIResourceURL<N extends ResourceEndpoints> = `https://pokeapi.co/api/v2/${N}/${string}`;

type NamedAPIResource<N extends ResourceEndpoints> = {
    name: string;
    url: NamedAPIResourceURL<N> | undefined;
}

type LocationArea = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: Array<EncounterMethodRate>;
    location: Location;
    names: Array<Name>;
    pokemon_encounters: Array<PokemonEncounter>;
}

class ResourceNamesEndpointsMap {
    readonly Location        = "location";
    readonly EncounterMethod = "encounter-method";
    readonly Version         = "version";
    readonly Language        = "language";
    readonly PokemonForm     = "pokemon-form";
    readonly Ability         = "ability";
    readonly Item            = "item";
    readonly MoveLearnMethod = "move-learn-method";
    readonly VersionGroup    = "version-group";
    readonly Move            = "move";
    readonly Generation      = "generation";
    readonly Type            = "type";
    readonly Stat            = "stat";
    readonly PokemonSpecies  = "pokemon-species";
}

const ResourceNamesEndpointsMapObject = new ResourceNamesEndpointsMap();

type Location = NamedAPIResource<"location">;
type EncounterMethod = NamedAPIResource<"encounter-method">;
type Version = NamedAPIResource<"version">;
type Language = NamedAPIResource<"language">;
type PokemonForm = NamedAPIResource<"pokemon-form">;
type Ability = NamedAPIResource<"ability">;
type Item = NamedAPIResource<"item">;
type MoveLearnMethod = NamedAPIResource<"move-learn-method">;
type VersionGroup = NamedAPIResource<"version-group">;
type Move = NamedAPIResource<"move">;
type Generation = NamedAPIResource<"generation">;
type Type = NamedAPIResource<"type">;
type Stat = NamedAPIResource<"stat">;
type PokemonSpecies = NamedAPIResource<"pokemon-species">;

type EncounterMethodRate = {
    encounter_method: EncounterMethod;
    version_details: EncounterVersionDetails;
}

type EncounterVersionDetails = {
    rate: number;
    version: Version;
}

type Name = {
    name: string;
    language: Language;
}

type PokemonAbility = {
    is_hidden: boolean;
    slot: number;
    ability: Ability;
}

type VersionGameIndex = {
    game_index: number;
    version: Version;
}

type PokemonHeldItem = {
    item: Item;
    version_details: Array<PokemonHeldItemVersion>;
}

type PokemonHeldItemVersion = {
    version: Version;
    rarity: number;
}

type PokemonMove = {
    move: Move;
    version_group_details: PokemonMoveVersion;
}

type PokemonMoveVersion = {
    move_learn_method: MoveLearnMethod;
    version_group: VersionGroup;
    level_learned_at: number;
    order: number;
}

type PokemonTypePast = {
    generation: Generation;
    types: Array<PokemonType>;
}

type PokemonType = {
    slot: number;
    type: Type;
}

type PokemonAbilityPast = {
    generation: Generation;
    abilities: Array<PokemonAbility>;
}

type PokemonStatPast = {
    generation: Generation;
    stats: Array<PokemonStat>;
}

type PokemonStat = {
    stat: Stat;
    effort: number;
    base_stat: number;
}

type PokemonSprites = {
    front_default: string;
    front_shiny: string;
    front_female: string;
    front_shiny_female: string;
    back_default: string;
    back_shiny: string;
    back_female: string;
    back_shiny_female: string;
}

type PokemonCries = {
    latest: string;
    legacy: string;
}

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    is_default: boolean;
    order: number;
    weight: number;
    abilities: Array<PokemonAbility>;
    forms: PokemonForm;
    game_indices: Array<VersionGameIndex>;
    held_items: Array<PokemonHeldItem>;
    location_area_encounters: string;
    moves: Array<PokemonMove>;
    past_types: Array<PokemonTypePast>;
    past_abilitys: Array<PokemonAbilityPast>;
    past_stats: Array<PokemonStatPast>;
    sprites: PokemonSprites;
    cries: PokemonCries;
    species: PokemonSpecies;
    stats: Array<PokemonStat>;
    types: Array<PokemonType>;
}

type VersionEncounterDetail = {
    effect: string;
    short_effect: string;
    language: Language;
}

type PokemonEncounter = {
    pokemon: Pokemon;
    version_details: Array<VersionEncounterDetail>;
}



// @magic types

type ResourceEndpoints = ResourceNamesEndpointsMap[keyof ResourceNamesEndpointsMap];
type ResourceNames = keyof ResourceNamesEndpointsMap

type ResourceFromName<T extends ResourceNames> = NamedAPIResource<ResourceNamesEndpointsMap[keyof ResourceNamesEndpointsMap]>

function resourceIsOfType<T extends ResourceNames>(
    resource: NamedAPIResource<ResourceEndpoints>,
    type: T): resource is ResourceFromName<T> {
    let endpoint = ResourceNamesEndpointsMapObject[type];
    return resource.url?.startsWith(`https://pokeapi.co/api/v2/${endpoint}/`) || false;
}
