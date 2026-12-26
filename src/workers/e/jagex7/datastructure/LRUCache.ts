import { LinkedList } from './LinkedList';

// 780 obf: e.dkf
export class LRUCache<T extends {} = {}> {
    // 780 obf: e.dkf._tu
    readonly cacheSize: number;
    // 780 obf: e.dkf._era
    private avaialbleSize: number;
    // 780 obf: e.dkf._tw
    readonly cacheRemoveListener;
    // 780 obf: e.dkf._tv
    readonly cacheAddListener;
    // 780 obf: e.dkf.data
    readonly data: Record<number, T | null | undefined>;
    // 780 obf: e.dkf._erb
    private readonly cacheRecents: LinkedList;
    // 780 obf: e.dkf._erc
    private cacheCleanCycle: number;

    // 780 obf: e.dkf.<init>
    constructor(arg0: {
        // 780 obf: e._tu
        cacheSize: number;
        // 780 obf: e._tw
        cacheRemoveListener?(arg0: NoInfer<T>): void;
        // 780 obf: e._tv
        cacheAddListener?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1727 ');
        }

        this.cacheRemoveListener = null;
        this.cacheAddListener = null;
        this.data = {};
        this.cacheRecents = new LinkedList();
        this.cacheCleanCycle = 0;

        this.cacheSize = arg0.cacheSize;
        this.avaialbleSize = this.cacheSize;
        if (arg0.cacheRemoveListener !== undefined && arg0.cacheRemoveListener !== null) {
            this.cacheRemoveListener = arg0.cacheRemoveListener;
        }
        if (arg0.cacheAddListener !== undefined && arg0.cacheAddListener !== null) {
            this.cacheAddListener = arg0.cacheAddListener;
        }
    }

    // 780 obf: e.dkf.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.cacheRecents.unlink as ((arg0: typeof var1) => void) & typeof this.cacheRecents.unlink)(var1);
            (this.cacheRecents.addLast as ((arg0: typeof var1) => void) & typeof this.cacheRecents.addLast)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.cacheCleanCycle;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 780 obf: e.dkf.remove
    remove(arg0: number): void {
        (this.removeValue as ((arg0: {} | null) => void) & typeof this.removeValue)(this.find(arg0));
    }

    // 780 obf: e.dkf._erf
    removeValue(
        arg0: {
            // 780 obf: e._erg
            __lruCacheKey: number;
            // 780 obf: e._eri
            __lruCacheMemorySize: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.__lruCacheKey] = null;
            (this.cacheRecents.unlink as ((arg0_2: typeof arg0) => void) & typeof this.cacheRecents.unlink)(arg0);
            if (this.cacheRemoveListener !== null) {
                (this.cacheRemoveListener as ((arg0_2: typeof arg0) => void) & typeof this.cacheRemoveListener)(arg0);
            }
            this.avaialbleSize += arg0.__lruCacheMemorySize;
        }
    }

    // 780 obf: e.dkf.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 780 obf: e.dkf.put
    put(
        arg0: T &
            Partial<{
                // 780 obf: e._erg
                __lruCacheKey: number;
                // 780 obf: e._eri
                __lruCacheMemorySize: number;
                // 780 obf: e._erd
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1728 ' + arg1 + '1728 ');
        }
        this.remove(arg2);
        this.avaialbleSize -= arg1;
        while (this.avaialbleSize < 0) {
            const var1 = this.cacheRecents.getFirst();
            this.removeValue(
                var1 as {
                    // 780 obf: e._erg
                    __lruCacheKey: number;
                    // 780 obf: e._eri
                    __lruCacheMemorySize: number;
                } | null
            );
        }
        arg0.__lruCacheKey = arg2;
        arg0.__lruCacheMemorySize = arg1;
        arg0.lastUseCycle = this.cacheCleanCycle;
        this.data[arg2] = arg0;
        (this.cacheRecents.addLast as ((arg0_2: typeof arg0) => void) & typeof this.cacheRecents.addLast)(arg0);
        if (this.cacheAddListener !== null) {
            this.cacheAddListener(arg0);
        }
    }

    // 780 obf: e.dkf._erk
    clean(arg0: number): void {
        this.cacheCleanCycle++;
        for (let var1 = this.cacheRecents.getFirst(); var1 !== null; var1 = this.cacheRecents.getNext()) {
            if (this.cacheCleanCycle - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.removeValue as ((arg0: typeof var1) => void) & typeof this.removeValue)(var1);
            } else {
                break;
            }
        }
    }

    // 780 obf: e.dkf._yh
    reset(): void {
        for (let var1 = this.cacheRecents.getFirst(); var1 !== null; var1 = this.cacheRecents.getNext()) {
            (this.removeValue as ((arg0: typeof var1) => void) & typeof this.removeValue)(var1);
        }
        this.cacheRecents.reset();
        this.avaialbleSize = this.cacheSize;
    }

    // 780 obf: e.dkf._erm
    getRemaining(): number {
        return this.avaialbleSize;
    }

    // 780 obf: e.dkf._ern
    getCacheSize(): number {
        return this.cacheSize;
    }

    // 780 obf: e.dkf._dpg
    getRecents(): LinkedList {
        return this.cacheRecents;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
