// 858 f.ddu, g.ese, bootstrap.jq (module 162)

/** Bounded, last-in-first-out storage for short-lived render objects. */
export class FastPool<T extends object, Args extends unknown[]> {
    readonly constructorFunc: (...args: Args) => T;
    readonly destructorFunc?: (this: T) => void;
    readonly resetFunc?: (this: T, ...args: Args) => void;
    readonly cacheSize: number;
    readonly pooledData: (T | undefined)[];

    poolCursor = 0;

    constructor(create: (...args: Args) => T, release?: (this: T) => void, reset?: (this: T, ...args: Args) => void, poolSize?: number) {
        this.constructorFunc = create;
        this.destructorFunc = release;
        this.resetFunc = reset;
        this.cacheSize = poolSize || 50;
        this.pooledData = new Array(this.cacheSize);
    }

    get(...args: Args): T {
        if (this.poolCursor === 0) {
            return this.constructorFunc.apply(undefined, args);
        }

        const index = --this.poolCursor;
        const object = this.pooledData[index]!;
        this.pooledData[index] = undefined;
        this.resetFunc?.apply(object, args);
        return object;
    }

    destruct(object: T): void {
        // The backing array is preallocated. Its length is always the capacity.
        if (this.poolCursor >= this.cacheSize) {
            return;
        }
        this.destructorFunc?.call(object);
        this.pooledData[this.poolCursor++] = object;
    }
}
