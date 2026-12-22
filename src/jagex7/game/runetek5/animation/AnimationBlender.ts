// 858 bootstrap.bke (module 370)
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
export class AnimationBlender {
    member1994: any = undefined;
    member4242: any[] = new Array(0);
    modifiesAlpha: boolean = false;
    member4243: boolean = false;
    declare member4244: number;
    constructor() {}
    isModifiesAlpha() {
        return this.modifiesAlpha;
    }
    member583() {
        this.member1994 = undefined;
        this.member4244 = -1;
        this.member4242 = new Array(0);
        this.modifiesAlpha = false;
        this.member4243 = false;
    }
    member843(e, i, k, h, j, q, modifiesAlpha, m) {
        this.member1994 = e;
        this.modifiesAlpha = modifiesAlpha;
        let o = 0,
            n = undefined;
        if (m !== undefined) {
            o = m.member4226();
            n = m.member2894();
        }
        if (this.member4242[o] === undefined) {
            this.member4242[o] = new AnimationBlenderInstance(i, k, h, j, q, n);
        } else {
            this.member4242[o].member843(i, k, h, j, q, n);
        }
        if (n !== undefined) {
            this.member4243 = true;
        }
    }
    member1733(o, i: any, h) {
        const m = this.member1994.member2135();
        if (this.member4243) {
            for (var q = 0; q < h.length; q++) {
                h[q] = m[q];
            }
        }
        for (let u = 0; u < this.member4242.length; u++) {
            const s = this.member4242[u];
            if (s === undefined) {
                continue;
            }
            if (s.member4244 < 0 || (s.member4245 === null && s.member4246 === null)) {
                if (o !== null) {
                    for (var i: any = 0; i < o.length; i++) {
                        if (o[i] === undefined) {
                            continue;
                        }
                        var v = 1;
                        if (s.member2895 !== undefined) {
                            v = s.member2895[i];
                        }
                        const t = o[i] * 12;
                        for (let n = 0; n < 12; n++) {
                            h[t + n] = h[t + n] * (1 - v) + m[i * 12 + n] * v;
                        }
                    }
                } else {
                    var v = 1;
                    if (s.member2895 !== undefined) {
                        v = s.member2895[i];
                    }
                    for (var q = 0; q < 12; q++) {
                        h[q] = h[q] * (1 - v) + m[q] * v;
                    }
                }
            } else if (s.member4245 === null) {
                s.member4246.member1970(o, i, h, s.member2895);
            } else if (s.member4246 === null) {
                s.member4245.member1970(o, i, h, s.member2895);
            } else if (!this.member1994.member2138() || s.member4247 === s.member4244) {
                s.member4246.member1970(o, i, h, s.member2895);
            } else {
                const k = s.member4246.member1965();
                var r;
                if (k > s.member4247) {
                    r = k - s.member4247;
                } else {
                    r = s.member1996 - s.member4247;
                }
                const g = s.member4244 - s.member4247;
                const e = g / r;
                s.member4246.member1971(s.member4245, e, o, i, h, s.member2895);
            }
        }
        return h;
    }
    member1734(y, i) {
        for (let x = 0; x < this.member4242.length; x++) {
            const t = this.member4242[x];
            if (t === undefined) {
                continue;
            }
            if (t.member4244 < 0 || (t.member4245 === null && t.member4246 === null)) {
                return this.member1994.member2136();
            }
            if (t.member4245 === null) {
                b(t.member4246.member1734(), y, i, t.member2895);
            } else if (t.member4246 === null) {
                b(t.member4245.member1734(), y, i, t.member2895);
            } else {
                const k = t.member4246.member1734();
                if (!this.member1994.member2138() || t.member4247 === t.member4244) {
                    b(k, y, i, t.member2895);
                } else {
                    const v = t.member4246.member1968();
                    const m = t.member4245.member1734();
                    const q = t.member4245.member1968();
                    const n = t.member4246.member1965();
                    var s;
                    if (n > t.member4247) {
                        s = n - t.member4247;
                    } else {
                        s = t.member1996 - t.member4247;
                    }
                    const g = t.member4244 - t.member4247;
                    const e = g / s;
                    for (var o = 0; o < 4; o++) {
                        i[o] = AnimationConstants.member365[o];
                    }
                    for (let r = 0; r < y.length; r++) {
                        if (y[r] !== undefined) {
                            const h = y[r] * 4;
                            if (h === 0) {
                                throw new Error('1065 ');
                            }
                            let u = k;
                            if (r * 4 >= k.length) {
                                u = AnimationConstants.member380;
                            }
                            let z = m;
                            if (r * 4 >= m.length) {
                                z = AnimationConstants.member380;
                            }
                            if (
                                (v !== null && (v[r] & AnimationConstants.member376) !== 0) ||
                                (q !== null && (q[r] & AnimationConstants.member375) !== 0)
                            ) {
                                for (var o = 0; o < 4; o++) {
                                    i[h + o] = u[r * 4 + o];
                                }
                            } else {
                                for (var o = 0; o < 4; o++) {
                                    i[h + o] = u[r * 4 + o] + (z[r * 4 + o] - u[r * 4 + o]) * e;
                                }
                            }
                        }
                    }
                }
            }
        }
        return i;
    }
    member1735(i, e) {
        for (let r = 0; r < this.member4242.length; r++) {
            const y = this.member4242[r];
            if (y === undefined) {
                continue;
            }
            if (y.member4244 < 0 || (y.member4245 === null && y.member4246 === null)) {
                return this.member1994.member2137();
            }
            if (y.member4245 === null) {
                c(y.member4246.member1966(), i, e, y.member2895);
            } else if (y.member4246 === null) {
                c(y.member4245.member1966(), i, e, y.member2895);
            } else {
                const o = y.member4246.member1966();
                if (!this.member1994.member2138() || y.member4247 === y.member4244) {
                    c(o, i, e, y.member2895);
                } else {
                    const u = y.member4246.member1969();
                    const v = y.member4245.member1966();
                    const h = y.member4245.member1969();
                    const k = y.member4246.member1965();
                    var z;
                    if (k > y.member4247) {
                        z = k - y.member4247;
                    } else {
                        z = y.member1996 - y.member4247;
                    }
                    const n = y.member4244 - y.member4247;
                    const A = n / z;
                    const m = AnimationConstants.member366;
                    for (var s = 0; s < m; s++) {
                        e[s] = AnimationConstants.member367[s];
                    }
                    for (let x = 0; x < i.length; x++) {
                        if (i[x] !== undefined) {
                            const q = i[x] * m;
                            if (q === 0) {
                                throw new Error('1067 ');
                            }
                            let t = o;
                            if (x * m >= o.length) {
                                t = AnimationConstants.member381;
                            }
                            let g = v;
                            if (x * m >= v.length) {
                                g = AnimationConstants.member381;
                            }
                            if (
                                (u !== null && (u[x] & AnimationConstants.member376) !== 0) ||
                                (h !== null && (h[x] & AnimationConstants.member375) !== 0)
                            ) {
                                for (var s = 0; s < m; s++) {
                                    e[q + s] = t[x * m + s];
                                }
                            } else {
                                for (var s = 0; s < m; s++) {
                                    e[q + s] = t[x * m + s] + (g[x * m + s] - t[x * m + s]) * A;
                                }
                            }
                        }
                    }
                }
            }
        }
        return e;
    }
}
var b = function (g, k, n, _arg3?: unknown) {
    for (var i = 0; i < 4; i++) {
        n[i] = AnimationConstants.member365[i];
    }
    for (let e = 0; e < k.length; e++) {
        if (k[e] !== undefined) {
            const h = k[e] * 4;
            if (h === 0) {
                throw new Error('1066 ');
            }
            let m = g;
            if (e * 4 >= g.length) {
                m = AnimationConstants.member380;
            }
            for (var i = 0; i < 4; i++) {
                n[h + i] = m[e * 4 + i];
            }
        }
    }
};
var c = function (n, m, h, _arg3?: unknown) {
    const k = AnimationConstants.member366;
    for (var i = 0; i < k; i++) {
        h[i] = AnimationConstants.member367[i];
    }
    for (let e = 0; e < m.length; e++) {
        if (m[e] !== undefined) {
            const g = m[e] * k;
            if (g === 0) {
                throw new Error('1068 ');
            }
            let o = n;
            if (e * k >= n.length) {
                o = AnimationConstants.member381;
            }
            for (var i = 0; i < k; i++) {
                h[g + i] = o[e * k + i];
            }
        }
    }
};
class AnimationBlenderInstance {
    declare member4244: any;
    declare member4247: any;
    declare member1996: any;
    declare member4246: any;
    declare member4245: any;
    declare member2895: any;
    constructor(j, k, e, i, g, h) {
        this.member4244 = j;
        this.member4247 = k;
        this.member1996 = k;
        this.member4246 = i;
        this.member4245 = g;
        this.member2895 = h;
    }
    member843(j, k, e, i, g, h) {
        this.member4244 = j;
        this.member4247 = k;
        this.member1996 = k;
        this.member4246 = i;
        this.member4245 = g;
        this.member2895 = h;
    }
}
