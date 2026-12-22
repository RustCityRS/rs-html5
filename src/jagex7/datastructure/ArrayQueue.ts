// 858 h.fzv, bootstrap.gw (module 212)
export class ArrayQueue {
    declare data: any;
    declare member2695: number;
    declare member2696: number;
    declare member2697: any;
    constructor(b) {
        this.data = [];
        this.member2695 = 0;
        this.member2696 = 0;
        this.member2697 = b === undefined ? true : b;
    }
    member2698(b) {
        if (this.member2696 === this.data.length) {
            this.data.push(b);
        } else {
            this.data[this.member2696] = b;
        }
        this.member2696++;
    }
    member2699() {
        const g = this.data;
        const e = g.length;
        const c = this.member2696;
        let d = this.member2695;
        if (c === d) {
            return undefined;
        }
        const b = g[d];
        this.member2695++;
        d = this.member2695;
        if (this.member2697) {
            if ((e - d) << 1 <= e) {
                this.data = g.slice(d);
                this.member2695 = 0;
                this.member2696 = this.data.length;
            } else {
                g[this.member2695 - 1] = undefined;
            }
        } else {
            g[this.member2695 - 1] = undefined;
            if (this.member2695 === c) {
                this.member2695 = 0;
                this.member2696 = 0;
            }
        }
        return b;
    }
    member2700() {
        return this.member2695 === this.member2696 ? undefined : this.data[this.member2695];
    }
    getItem(b) {
        if (b < 0) {
            throw new Error('1017 ');
        }
        if (b >= this.getLength()) {
            throw new Error('1018 ');
        }
        return this.data[this.member2695 + b];
    }
    getLength() {
        return this.member2696 - this.member2695;
    }
}
