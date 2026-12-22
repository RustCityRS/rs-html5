// 858 f.eiv, g.fow, bootstrap.bxt (module 81)
export class Trig {
    declare static member610: typeof z;
    static sin(B) {
        return d[B];
    }
    static cos(B) {
        return a[B];
    }
}
var a, d;
const x = 16384;
const h = x - 1;
const t = 14;
const A = x / (Math.PI * 2);
const g = t - 11;
const e = 16384;
const m = e - 1;
const z = 14;
Trig.member610 = z;
const o = x >> 4;
const s = x >> 3;
const u = s + s;
const v = u + s;
const y = u + u;
const j = y + s;
const k = y + u;
const b = k + s;
const c = x;
d = new Array(x);
a = new Array(x);
const i = (Math.PI * 2) / x;
for (let q = 0; q < x; q++) {
    d[q] = Math.floor(e * Math.sin(q * i));
    a[q] = Math.floor(e * Math.cos(q * i));
}
