// 858 f.dit, g.fju, bootstrap.hk (module 173)
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';
export class BillboardRawLoader {
    static member1709() {
        return c;
    }
    static member1894() {
        return groupFileArrayLength;
    }
    static member1895() {
        return b;
    }
    static init(i, h) {
        d = i;
        g = h;
    }
    static destroy() {
        c = 0;
        groupFileArrayLength = 0;
        b = null;
    }
    static member1896(h) {
        return b[h];
    }
    static service() {
        if (!d.indexReady(g)) {
            return false;
        }
        if (b === null) {
            const j = d.groupReady(g, 0);
            if (j) {
                groupFileArrayLength = d.getIndex(g).getGroupFileArrayLength(0);
                b = new Array(groupFileArrayLength + 1);
                for (let i = 0; i < groupFileArrayLength; i++) {
                    const file = d.getFile(g, 0, i, Js5FetchPriority.member841);
                    if (file !== undefined) {
                        b[i] = new BillboardRaw(file);
                        c++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
var d;
var g;
var c = 0;
var groupFileArrayLength = 0;
var b = null;
