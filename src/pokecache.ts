type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalID: NodeJS.Timeout | undefined = undefined;
    #interval: number = 0;
    add<T>(key:string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val
        });
    }
    get<T>(key:string): T | undefined {
        return this.#cache.get(key)?.val;
    }
    #reap() {
        let until = Date.now() - this.#interval;
        for (let [key,entry] of this.#cache) {
            if (entry.createdAt <= until) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalID = setInterval(() => this.#reap(), this.#interval);
    }
    stopReapLoop() {
        clearInterval(this.#reapIntervalID);
        this.#reapIntervalID = undefined;
    }
    constructor(cacheTimeout: number) {
        this.#interval = cacheTimeout;
        this.#startReapLoop();
    }
}
