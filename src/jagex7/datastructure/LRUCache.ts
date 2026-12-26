import { LinkedList } from './LinkedList';

// 858 obf: bootstrap.qv
export class LRUCache<T extends {} = {}> {
    // 858 obf: bootstrap.qv._qf
    readonly cacheSize: number;
    // 858 obf: bootstrap.qv._onh
    private avaialbleSize: number;
    // 858 obf: bootstrap.qv._qh
    readonly cacheRemoveListener;
    // 858 obf: bootstrap.qv._qg
    readonly cacheAddListener;
    // 858 obf: bootstrap.qv.data
    data: Record<number, T | null | undefined>;
    // 858 obf: bootstrap.qv._oni
    private readonly cacheRecents: LinkedList;
    // 858 obf: bootstrap.qv._onj
    private cacheCleanCycle: number;

    // 858 obf: bootstrap.qv.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qf
        cacheSize: number;
        // 858 obf: bootstrap._qh
        cacheRemoveListener?(arg0: NoInfer<T>): void;
        // 858 obf: bootstrap._qg
        cacheAddListener?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1524 ');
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

    // 858 obf: bootstrap.qv.find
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

    // 858 obf: bootstrap.qv.remove
    remove(arg0: number): void {
        (this.removeValue as ((arg0: {} | null) => void) & typeof this.removeValue)(this.find(arg0));
    }

    // 858 obf: bootstrap.qv._onl
    removeValue(
        arg0: {
            // 858 obf: bootstrap._onn
            __lruCacheKey: number;
            // 858 obf: bootstrap._onp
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

    // 858 obf: bootstrap.qv.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 858 obf: bootstrap.qv.put
    put(
        arg0: T &
            Partial<{
                // 858 obf: bootstrap._onn
                __lruCacheKey: number;
                // 858 obf: bootstrap._onp
                __lruCacheMemorySize: number;
                // 858 obf: bootstrap._onk
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1525 ' + arg1 + '1525 ');
        }
        this.remove(arg2);
        this.avaialbleSize -= arg1;
        while (this.avaialbleSize < 0) {
            const var1 = this.cacheRecents.getFirst();
            this.removeValue(
                var1 as {
                    // 858 obf: bootstrap._onn
                    __lruCacheKey: number;
                    // 858 obf: bootstrap._onp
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

    // 858 obf: bootstrap.qv._onq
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

    // 858 obf: bootstrap.qv._bff
    reset(): void {
        for (let var1 = this.cacheRecents.getFirst(); var1 !== null; var1 = this.cacheRecents.getNext()) {
            (this.removeValue as ((arg0: typeof var1) => void) & typeof this.removeValue)(var1);
        }
        this.cacheRecents.reset();
        this.avaialbleSize = this.cacheSize;
    }

    // 858 obf: bootstrap.qv._jda
    getRemaining(): number {
        return this.avaialbleSize;
    }

    // 858 obf: bootstrap.qv._hov
    getCacheSize(): number {
        return this.cacheSize;
    }

    // 858 obf: bootstrap.qv._duy
    getRecents(): LinkedList {
        return this.cacheRecents;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
