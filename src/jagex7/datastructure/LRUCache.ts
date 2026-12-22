// 858 f.dkf, g.frf, bootstrap.qv (module 105)
import { LinkedList } from './LinkedList';
export class LRUCache {
    cacheSize: number = 0;
    availableSize: number = 0;
    cacheRemoveListener: any = null;
    cacheAddListener: any = null;
    declare data: any;
    declare cacheRecents: LinkedList;
    declare cacheCleanCycle: number;
    constructor(lruCache) {
        this.data = {};
        this.cacheRecents = new LinkedList();
        this.cacheCleanCycle = 0;
        if (lruCache.cacheSize !== undefined) {
            this.cacheSize = lruCache.cacheSize;
            this.availableSize = this.cacheSize;
            if (lruCache.cacheRemoveListener !== undefined && lruCache.cacheRemoveListener !== null) {
                this.cacheRemoveListener = lruCache.cacheRemoveListener;
            }
            if (lruCache.cacheAddListener !== undefined && lruCache.cacheAddListener !== null) {
                this.cacheAddListener = lruCache.cacheAddListener;
            }
        } else {
            throw new Error('1524 ');
        }
    }
    find(key) {
        const value = this.data[key];
        if (value !== undefined && value !== null) {
            this.cacheRecents.unlink(value);
            this.cacheRecents.addLast(value);
            value.lastUseCycle = this.cacheCleanCycle;
        }
        if (value === undefined) {
            return null;
        } else {
            return value;
        }
    }
    remove(key) {
        this.removeValue(this.find(key));
    }
    removeValue(value) {
        if (value !== null) {
            this.data[value.__lruCacheKey] = null;
            this.cacheRecents.unlink(value);
            if (this.cacheRemoveListener !== null) {
                this.cacheRemoveListener(value);
            }
            this.availableSize += value.__lruCacheMemorySize;
        }
    }
    put(value, memorySize, key) {
        if (memorySize > this.cacheSize) {
            throw new Error('1525 ' + memorySize + '1525 ');
        }
        this.remove(key);
        this.availableSize -= memorySize;
        while (this.availableSize < 0) {
            const removeNode = this.cacheRecents.getFirst();
            this.removeValue(removeNode);
        }
        value.__lruCacheKey = key;
        value.__lruCacheMemorySize = memorySize;
        value.lastUseCycle = this.cacheCleanCycle;
        this.data[key] = value;
        this.cacheRecents.addLast(value);
        if (this.cacheAddListener !== null) {
            this.cacheAddListener(value);
        }
    }
    clean(unusedCycles) {
        this.cacheCleanCycle++;
        for (let c = this.cacheRecents.getFirst(); c !== null; c = this.cacheRecents.getNext()) {
            if (this.cacheCleanCycle - c.lastUseCycle > unusedCycles) {
                this.removeValue(c);
            } else {
                break;
            }
        }
    }
    reset() {
        for (let node = this.cacheRecents.getFirst(); node !== null; node = this.cacheRecents.getNext()) {
            this.removeValue(node);
        }
        this.cacheRecents.reset();
        this.availableSize = this.cacheSize;
    }
    getRemaining() {
        return this.availableSize;
    }
    getCacheSize() {
        return this.cacheSize;
    }
    getRecents() {
        return this.cacheRecents;
    }
}
