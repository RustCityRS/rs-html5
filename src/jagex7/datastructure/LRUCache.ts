// 858 f.dkf, g.frf, bootstrap.qv (module 105)
import { LinkedList } from './LinkedList';

interface CacheOptions<T> {
    cacheSize: number;
    cacheRemoveListener?: (value: T) => void;
    cacheAddListener?: (value: T) => void;
}

type CacheKey = number | string;
type CacheEntry<T> = T & { __lruCacheKey: CacheKey; __lruCacheMemorySize: number; lastUseCycle: number };

/** Entries carry their own list links and cache metadata. Size is measured in caller-defined units. */
export class LRUCache<T extends object = object> {
    readonly cacheSize: number;

    private availableSize: number;

    private readonly cacheRemoveListener: ((value: T) => void) | null;
    private readonly cacheAddListener: ((value: T) => void) | null;
    private readonly data: Record<CacheKey, CacheEntry<T> | null> = {};
    private readonly cacheRecents = new LinkedList<CacheEntry<T>>();

    private cacheCleanCycle = 0;

    constructor({ cacheSize, cacheRemoveListener, cacheAddListener }: CacheOptions<T>) {
        this.cacheSize = cacheSize;
        this.availableSize = cacheSize;
        this.cacheRemoveListener = cacheRemoveListener ?? null;
        this.cacheAddListener = cacheAddListener ?? null;
    }

    find(key: CacheKey): T | null {
        const entry = this.data[key];
        if (entry === undefined || entry === null) {
            return null;
        }
        this.cacheRecents.unlink(entry);
        this.cacheRecents.addLast(entry);
        entry.lastUseCycle = this.cacheCleanCycle;
        return entry;
    }

    remove(key: CacheKey): void {
        this.removeValue(this.find(key));
    }

    removeValue(value: T | null): void {
        if (value === null) {
            return;
        }
        const entry = value as CacheEntry<T>;
        this.data[entry.__lruCacheKey] = null;
        this.cacheRecents.unlink(entry);
        this.cacheRemoveListener?.(entry);
        this.availableSize += entry.__lruCacheMemorySize;
    }

    put(value: T, memorySize: number, key: CacheKey): void {
        if (memorySize > this.cacheSize) {
            throw new Error('1525 ' + memorySize + '1525 ');
        }
        this.remove(key);
        this.availableSize -= memorySize;
        while (this.availableSize < 0) {
            this.removeValue(this.cacheRecents.getFirst());
        }

        const entry = value as CacheEntry<T>;
        entry.__lruCacheKey = key;
        entry.__lruCacheMemorySize = memorySize;
        entry.lastUseCycle = this.cacheCleanCycle;
        this.data[key] = entry;
        this.cacheRecents.addLast(entry);
        this.cacheAddListener?.(entry);
    }

    clean(unusedCycles: number): void {
        this.cacheCleanCycle++;
        for (let entry = this.cacheRecents.getFirst(); entry !== null; entry = this.cacheRecents.getNext()) {
            if (this.cacheCleanCycle - entry.lastUseCycle > unusedCycles) {
                this.removeValue(entry);
            } else {
                break;
            }
        }
    }

    reset(): void {
        for (let entry = this.cacheRecents.getFirst(); entry !== null; entry = this.cacheRecents.getNext()) {
            this.removeValue(entry);
        }
        this.cacheRecents.reset();
        this.availableSize = this.cacheSize;
    }

    getRemaining(): number {
        return this.availableSize;
    }

    getCacheSize(): number {
        return this.cacheSize;
    }

    getRecents(): LinkedList<CacheEntry<T>> {
        return this.cacheRecents;
    }
}
