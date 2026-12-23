// 858 bootstrap.zu (module 260)
import type { Js5Index } from '../index/Js5Index';
import { LRUCache } from '../../datastructure/LRUCache';
import { Packet } from '../../bytepacking/Packet';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';

interface CachedGroup {
    member2762: number;
    member2761: number;
    groupData: ArrayBuffer;
}

export class Js5MemoryCache {
    readonly member3227: LRUCache<CachedGroup>;
    readonly member3226: number;

    constructor(options: { cacheSize: number; member3226: number }) {
        const g = {
            cacheSize: options.cacheSize
        };
        this.member3227 = new LRUCache<CachedGroup>(g);
        this.member3226 = options.member3226;
    }

    getCacheSize() {
        return this.member3227.getCacheSize();
    }

    member3228(k: number, j: number, h: number, g: number, e: ArrayBuffer) {
        const i = {
            member2762: h,
            member2761: g,
            groupData: e
        };
        this.member3227.put(i, e.byteLength, a(k, j));
    }

    member3229(i: number, q: number, m: number, k: Js5Index) {
        const j = this.member3227.find(a(i, q));
        if (j === null) {
            return undefined;
        }
        if (j.member2762 !== k.getVersion(q) || j.member2761 !== k.getCRC(q)) {
            this.member3232(i, q);
            return undefined;
        }
        const o = new Packet(undefined, j.groupData);
        if (k.getGroupFileCount(q) === 1) {
            return j.groupData.slice(0);
        }
        let e: number;
        if (k.hasSequentialFileIds(q)) {
            e = m;
        } else {
            const h = m;
            const n = k.getFileIds(q);
            for (let g = 0; g < n.length; g++) {
                if (h === n[g]) {
                    e = g;
                    break;
                }
            }
            if (e === undefined) {
                throw new Error('1107 ' + m + '1107 ' + h + '1107 ');
            }
        }
        return Js5GroupCodec.member2621(o, e);
    }

    getFile(j: number, i: number, e: number, h: Js5Index) {
        const g = this.member3229(j, i, e, h);
        if (g === undefined) {
            return undefined;
        }
        return new Packet(undefined, g);
    }

    member3236(j: number, i: number, e: number, h: Js5Index) {
        const g = this.member3229(j, i, e, h);
        if (g === undefined) {
            return false;
        }
        return true;
    }

    member3232(g: number, e: number) {
        this.member3227.remove(a(g, e));
    }

    member3237() {
        this.member3227.reset();
    }

    service() {
        this.member3227.clean(this.member3226);
    }

    member3238() {
        return 'Mem:' + Math.floor(this.member3227.getRemaining() / (1024 * 1024)) + 'M';
    }
}
function a(g: number, e: number) {
    return g + Math.pow(2, 8) * e;
}
