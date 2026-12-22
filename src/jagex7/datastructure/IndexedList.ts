// 858 f.dby, g.fta, h.fvn, bootstrap.ly (module 182)
const b = 0;
export class IndexedList {
    declare data: any[];
    declare size: number;
    declare iteratorCursor: number;
    constructor(d?: any) {
        this.data = new Array(d === undefined ? 10 : d);
        this.size = 0;
        this.iteratorCursor = 0;
    }
    member2038(d) {
        const e = this.data;
        if (this.size === e.length) {
            e.push(d);
        } else {
            e[this.size] = d;
        }
        this.size++;
    }
    removeItem(e) {
        for (let d = 0; d < this.size; d++) {
            if (e === this.data[d]) {
                return c(this, d);
            }
        }
    }
    getSize() {
        return this.size;
    }
    getFirst() {
        this.iteratorCursor = 0;
        return this.getNext();
    }
    getNext() {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }
    remove(_arg0?: unknown) {
        return c(this, --this.iteratorCursor);
    }
    reset() {
        const e = this.data;
        for (let d = 0; d < this.size; d++) {
            e[d] = undefined;
        }
        this.size = 0;
        this.iteratorCursor = 0;
    }
}
var c = function (i, g) {
    const h = i.data;
    const d = h[g];
    const e = --i.size;
    h[g] = h[e];
    h[e] = undefined;
    return d;
};
