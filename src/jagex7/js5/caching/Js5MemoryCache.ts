// 858 bootstrap.zu (module 260)
import { LRUCache } from '../../datastructure/LRUCache';
import { Packet } from '../../bytepacking/Packet';
import { Js5GroupCodec } from '../compression/Js5GroupCodec';
const c = false;
const d = true;
export class Js5MemoryCache {
    declare member3227: LRUCache;
    declare member3226: any;
    constructor(e) {
        if (e.cacheSize === undefined || e.member3226 === undefined) {
            throw new Error('1106 ');
        }
        const g = {
            cacheSize: e.cacheSize
        };
        this.member3227 = new LRUCache(g);
        this.member3226 = e.member3226;
    }
    getCacheSize() {
        return this.member3227.getCacheSize();
    }
    member3228(k, j, h, g, e) {
        const i = {
            member2762: h,
            member2761: g,
            groupData: e
        };
        this.member3227.put(i, e.byteLength, a(k, j));
    }
    member3229(i, q, m, k) {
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
        let e;
        if (k.hasSequentialFileIds(q)) {
            e = m;
        } else {
            const h = parseInt(m);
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
    getFile(j, i, e, h) {
        const g = this.member3229(j, i, e, h);
        if (g === undefined) {
            return undefined;
        }
        return new Packet(undefined, g);
    }
    member3236(j, i, e, h) {
        const g = this.member3229(j, i, e, h);
        if (g === undefined) {
            return false;
        }
        return true;
    }
    member3232(g, e) {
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
var a = function (g, e) {
    return g + Math.pow(2, 8) * e;
};
