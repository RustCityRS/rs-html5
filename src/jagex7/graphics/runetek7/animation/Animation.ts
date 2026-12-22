// 858 f.dfk, bootstrap.zm (module 178)
import { AnimationFrameRT7 } from './AnimationFrameRT7';
const a = 1;
export class Animation {
    member1994: any = undefined;
    member1995: any[] = undefined;
    member1996: number = -1;
    modifiesAlpha: boolean = false;
    constructor(h, n, i, j, m?: any, k?: any, o?: any, e?: any) {
        if (h !== undefined && n !== undefined && i !== undefined && j !== undefined) {
            this.member1994 = h;
            d.call(this, n, i, j);
        } else if (h !== undefined && m !== undefined && k !== undefined) {
            this.member1994 = h;
            b.call(this, m, k);
        } else if (h !== undefined && o === true) {
            this.member1994 = h;
            this.member1995 = [];
        } else if (h !== undefined && e !== undefined) {
            this.member1994 = h;
            this.member1995 = new Array(e.member1997.length);
            for (let g = 0; g < this.member1995.length; g++) {
                this.member1995[g] = new AnimationFrameRT7(undefined, undefined, undefined, undefined, undefined, e.member1997[g]);
            }
            this.member1996 = e.member1996;
            this.modifiesAlpha = e.modifiesAlpha;
        } else {
            throw new Error('895 ');
        }
    }
    isModifiesAlpha() {
        return this.modifiesAlpha;
    }
    member1998(g, e, h) {
        if (this.member1995 === undefined || this.member1995.length === 0) {
            e.member843(this.member1994, -1, -1, -1, null, null, false, h);
            return;
        }
        if (g.member1999()) {
            var i;
            if (this.member1995.length === 1) {
                i = 0;
            } else {
                i = this.member1995[this.member1995.length - 2].member1965();
            }
            e.member843(
                this.member1994,
                i,
                i,
                this.member1996,
                this.member1995[this.member1995.length - 1],
                this.member1995[this.member1995.length - 1],
                this.modifiesAlpha,
                h
            );
            return;
        }
        if (g.member2000()) {
            e.member843(this.member1994, 0, 0, this.member1996, this.member1995[0], this.member1995[0], this.modifiesAlpha, h);
            return;
        }
        var i;
        if (g.member2001() === 0) {
            i = 0;
        } else {
            i = this.member1995[g.member2001() - 1].member1965();
        }
        e.member843(
            this.member1994,
            i + g.member2002(),
            i,
            this.member1996,
            this.member1995[g.member2001()],
            this.member1995[g.member2003()],
            this.modifiesAlpha,
            h
        );
    }
    member2004() {
        const h = new Array(this.member1995.length);
        let g = 0;
        for (let i = 0; i < this.member1995.length; i++) {
            const e = this.member1995[i].member1965();
            h[i] = e - g;
            g = e;
        }
        return h;
    }
    serialize(h) {
        const e = new Array(this.member1995.length);
        for (let g = 0; g < this.member1995.length; g++) {
            e[g] = this.member1995[g].serialize(h);
        }
        return {
            member1997: e,
            member1996: this.member1996,
            modifiesAlpha: this.modifiesAlpha
        };
    }
}
var d = function (g, i, e) {
    this.member1995 = new Array(g.length);
    let h = 0;
    for (let j = 0; j < g.length; j++) {
        h += i[j];
        this.member1995[j] = new AnimationFrameRT7(g[j], h, e);
        if (this.member1995[j] !== undefined && this.member1995[j].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.member1996 = h;
};
var b = function (packet, h) {
    const e = packet.g1();
    if (e !== a) {
        throw new Error('896 ' + e);
    }
    const g = packet.gSmart1or2();
    this.member1995 = new Array(g);
    for (let j = 0; j < g; j++) {
        this.member1995[j] = new AnimationFrameRT7(undefined, undefined, undefined, packet, h);
        if (this.member1995[j].isModifiesAlpha()) {
            this.modifiesAlpha = true;
        }
    }
    this.member1996 = this.member1995[g - 1].member1965();
};
