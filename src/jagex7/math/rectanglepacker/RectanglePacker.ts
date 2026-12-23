// 858 f.dqb, g.frb, bootstrap.bcy (module 134)

type PackedRect = [x: number, y: number, width: number, height: number];
interface NormalizedRect {
    x: number;
    y: number;
    w: number;
    h: number;
}

export class RectanglePacker {
    private readonly e: number = 0;
    private readonly a: number = 1;
    private readonly g: number = 2;
    private readonly k: number = 3;

    private readonly width: number;
    private readonly height: number;

    private d: number;
    private h: number = -1;

    private readonly n: PackedRect[];
    private readonly c: (PackedRect | undefined)[];

    constructor(options: { width: number; height: number }) {
        this.n = new Array(0);
        this.c = new Array(0);
        this.width = options.width;
        this.height = options.height;
        this.d = options.width * options.height;
        this.n.push([0, 0, options.width, options.height]);
    }

    member1271(x: number, r: number) {
        const t = this.j(x, r);
        if (t === -1) {
            return null;
        }
        const y = this.n[t];
        const z = y[this.g] - x;
        const v = y[this.k] - r;
        let u: PackedRect | undefined = undefined,
            s: PackedRect | undefined = undefined;
        if (z < v) {
            if (z > 0) {
                u = [y[this.e] + x, y[this.a], y[this.g] - x, r];
            }
            if (v > 0) {
                s = [y[this.e], y[this.a] + r, y[this.g], y[this.k] - r];
            }
        } else {
            if (z > 0) {
                u = [y[this.e] + x, y[this.a], y[this.g] - x, y[this.k]];
            }
            if (v > 0) {
                s = [y[this.e], y[this.a] + r, x, y[this.k] - r];
            }
        }
        this.n.splice(t, 1);
        if (u !== undefined) {
            this.n.push(u);
        }
        if (s !== undefined) {
            this.n.push(s);
        }
        y[this.g] = x;
        y[this.k] = r;
        this.c[++this.h] = y;
        this.d -= x * r;
        return {
            x: y[this.e],
            y: y[this.a],
            w: y[this.g],
            h: y[this.k],
            id: this.h
        };
    }

    member1273(r: number) {
        this.n.unshift([this.c[r][this.e], this.c[r][this.a], this.c[r][this.g], this.c[r][this.k]]);
        this.d += this.c[r][this.g] * this.c[r][this.k];
        delete this.c[r];
    }

    member1274() {
        const v: NormalizedRect[] = [];
        for (let t = 0; t < this.n.length; t++) {
            const u = this.n[t][this.g] / this.width;
            const s = this.n[t][this.k] / this.height;
            const r = this.n[t][this.e] / this.width;
            const z = (this.height - this.n[t][this.a]) / this.height - s;
            v.push({
                x: r,
                y: z,
                w: u,
                h: s
            });
        }
        return v;
    }

    member1275(z: number[]) {
        const v: NormalizedRect[] = [];
        for (let t = 0; t < z.length; t++) {
            const u = this.c[z[t]][this.g] / this.width;
            const s = this.c[z[t]][this.k] / this.height;
            const r = this.c[z[t]][this.e] / this.width;
            const A = (this.height - this.c[z[t]][this.a]) / this.height - s;
            v.push({
                x: r,
                y: A,
                w: u,
                h: s
            });
        }
        return v;
    }

    member1276() {
        let t: number;
        let r: number;

        let y = 0,
            u = 0;
        for (let s = 0; s < this.n.length; s++) {
            if (this.n[s] !== undefined) {
                t = this.n[s][this.g];
                r = this.n[s][this.k];
                y += t * r;
                u += t * r * Math.min(t, r);
            }
        }
        let x = 0;
        for (let s = 0; s < this.c.length; s++) {
            if (this.c[s] !== undefined) {
                t = this.c[s][this.g];
                r = this.c[s][this.k];
                x += t * r;
            }
        }
        const v = y * Math.min(this.width, this.height);
        return (v / u) * this.m();
    }

    private j(r: number, z: number) {
        let t = Infinity;
        let s = -1;
        for (let u = 0; u < this.n.length; u++) {
            const x = this.n[u];
            const y = x[this.g] - r;
            const A = x[this.k] - z;
            if (y === 0 && A === 0) {
                return u;
            }
            const v = Math.min(y, A);
            if (v < 0) {
                continue;
            }
            if (v < t) {
                t = v;
                s = u;
            }
        }
        return s;
    }

    private m() {
        return this.d / (this.width * this.height);
    }
}
