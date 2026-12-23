// 858 bootstrap.bmv (module 443)

export class Isaac {
    private readonly t: number = 8;
    private readonly z: number;
    private readonly d: number;

    private remaining: number;

    private readonly results: number[] | null;
    private readonly mm: number[] | null;

    private aa: number;
    private bb: number;
    private cc: number;

    constructor(options: { key: ArrayLike<number> }) {
        this.z = 1 << this.t;
        this.d = (this.z - 1) << 2;
        this.remaining = 0;
        this.results = null;
        this.mm = null;
        this.aa = 0;
        this.bb = 0;
        this.cc = 0;
        this.mm = new Array<number>(this.z);
        this.results = new Array<number>(this.z);
        for (let E = 0; E < this.z; E++) {
            this.mm[E] = 0;
            this.results[E] = 0;
        }
        for (let E = 0; E < options.key.length; E++) {
            this.results[E] = options.key[E];
        }
        let E: number;
        let C: number, A: number, y: number, o: number, x: number, v: number, i: number, u: number;
        C = A = y = o = x = v = i = u = 2654435769 | 0;
        for (E = 0; E < 4; ++E) {
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
        }
        for (E = 0; E < this.z; E += 8) {
            C = (C + this.results[E]) | 0;
            A = (A + this.results[E + 1]) | 0;
            y = (y + this.results[E + 2]) | 0;
            o = (o + this.results[E + 3]) | 0;
            x = (x + this.results[E + 4]) | 0;
            v = (v + this.results[E + 5]) | 0;
            i = (i + this.results[E + 6]) | 0;
            u = (u + this.results[E + 7]) | 0;
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
            this.mm[E] = C;
            this.mm[E + 1] = A;
            this.mm[E + 2] = y;
            this.mm[E + 3] = o;
            this.mm[E + 4] = x;
            this.mm[E + 5] = v;
            this.mm[E + 6] = i;
            this.mm[E + 7] = u;
        }
        for (E = 0; E < this.z; E += 8) {
            C = (C + this.mm[E]) | 0;
            A = (A + this.mm[E + 1]) | 0;
            y = (y + this.mm[E + 2]) | 0;
            o = (o + this.mm[E + 3]) | 0;
            x = (x + this.mm[E + 4]) | 0;
            v = (v + this.mm[E + 5]) | 0;
            i = (i + this.mm[E + 6]) | 0;
            u = (u + this.mm[E + 7]) | 0;
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
            this.mm[E] = C;
            this.mm[E + 1] = A;
            this.mm[E + 2] = y;
            this.mm[E + 3] = o;
            this.mm[E + 4] = x;
            this.mm[E + 5] = v;
            this.mm[E + 6] = i;
            this.mm[E + 7] = u;
        }
        this.generate();
        this.remaining = this.z;
    }

    next() {
        if (this.remaining === 0) {
            this.generate();
            this.remaining = this.z;
        }
        return this.results[--this.remaining];
    }

    peek() {
        if (this.remaining === 0) {
            this.generate();
            this.remaining = this.z;
        }
        return this.results[this.remaining - 1];
    }

    private generate() {
        let c: number, b: number, e: number;
        this.bb = (this.bb + ++this.cc) | 0;
        for (c = 0; c < this.z; ++c) {
            b = this.mm[c];
            if ((c & 2) === 0) {
                if ((c & 1) === 0) {
                    this.aa ^= this.aa << 13;
                } else {
                    this.aa ^= this.aa >>> 6;
                }
            } else if ((c & 1) === 0) {
                this.aa ^= this.aa << 2;
            } else {
                this.aa ^= this.aa >>> 16;
            }
            this.aa = (this.aa + this.mm[(c + this.z / 2) & (this.z - 1)]) | 0;
            this.mm[c] = e = (this.mm[(b & this.d) >> 2] + this.aa + this.bb) | 0;
            this.results[c] = this.bb = (this.mm[((e >> this.t) & this.d) >> 2] + b) | 0;
        }
    }
}
