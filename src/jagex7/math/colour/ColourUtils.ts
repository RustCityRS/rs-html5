// 858 f.eci, g.eyu, bootstrap.bbm (module 143)
export class ColourUtils {
    static member1441(m: number) {
        if (c === null) {
            j();
        }
        return c[m];
    }

    static member1442(m: number) {
        if (d === null) {
            k();
        }
        return d[m];
    }

    static member1443(s: number) {
        const n = ((s >> 16) & 255) / 256;
        const z = ((s >> 8) & 255) / 256;
        const t = (s & 255) / 256;
        let q = n;
        if (z < q) {
            q = z;
        }
        if (t < q) {
            q = t;
        }
        let r = n;
        if (z > r) {
            r = z;
        }
        if (t > r) {
            r = t;
        }
        let x = 0,
            u = 0,
            o = (q + r) / 2;
        if (q !== r) {
            if (o < 0.5) {
                u = (r - q) / (r + q);
            }
            if (o >= 0.5) {
                u = (r - q) / (2 - r - q);
            }
            if (n === r) {
                x = (z - t) / (r - q);
            } else if (z === r) {
                x = 2 + (t - n) / (r - q);
            } else if (t === r) {
                x = 4 + (n - z) / (r - q);
            }
        }
        x /= 6;
        let y = Math.floor(x * 256),
            m = Math.floor(u * 256),
            v = Math.floor(o * 256);
        if (m < 0) {
            m = 0;
        } else if (m > 255) {
            m = 255;
        }
        if (v < 0) {
            v = 0;
        } else if (v > 255) {
            v = 255;
        }
        if (v > 243) {
            m >>= 4;
        } else if (v > 217) {
            m >>= 3;
        } else if (v > 192) {
            m >>= 2;
        } else if (v > 179) {
            m >>= 1;
        }
        return (((y & 255) >> 2) << 10) + ((m >> 5) << 7) + (v >> 1);
    }

    static member1444(m: number, n: number, o: number) {
        return (m << 10) | (n << 7) | o;
    }

    static applyOffsetToColour(rgb: number, ambience: number, v: number, o: number) {
        if (v !== 0) {
            let r: number;
            if (ambience < 0) {
                r = 0;
            } else if (ambience > 127) {
                r = 16777215;
            } else {
                r = 131586 * ambience;
            }
            if (v === 256) {
                rgb = r;
            } else {
                const u = v,
                    t = 256 - v;
                rgb =
                    ((((r & 16711935) * u + (rgb & 16711935) * t) & 4278255360) + (((r & 65280) * u + (rgb & 65280) * t) & 16711680)) >> 8;
            }
        }
        if (o !== 0) {
            o += 256;
            let n = ((rgb & 16711680) >> 16) * o;
            if (n > 65535) {
                n = 65535;
            }
            let x = ((rgb & 65280) >> 8) * o;
            if (x > 65535) {
                x = 65535;
            }
            let s = (rgb & 255) * o;
            if (s > 65535) {
                s = 65535;
            }
            rgb = ((n << 8) & 16711680) + (x & 65280) + (s >> 8);
        }
        return rgb;
    }

    static member1446(q: number, u: number, n: number) {
        const s = (q & 4278190080) >> 24;
        const y = (s + (((u & 4278190080) >> 24) - s) * n) & 255;
        const o = (q & 16711680) >> 16;
        const t = (o + (((u & 16711680) >> 16) - o) * n) & 255;
        const v = (q & 65280) >> 8;
        const r = (v + (((u & 65280) >> 8) - v) * n) & 255;
        const x = q & 255;
        const m = (x + ((u & 255) - x) * n) & 255;
        return (y << 24) | (t << 16) | (r << 8) | m;
    }
}
let c: Uint32Array | null = null;

let d: Uint32Array | null = null;

function j() {
    let m: number;

    c = new Uint32Array(512 * 128);
    const u = 0.7 + (Math.random() * 0.03 - 0.015);
    for (let C = 0; C < 65536; C++) {
        const D = ((C >> 10) & 63) / 64 + 1 / 128;
        const B = ((C >> 7) & 7) / 8 + 1 / 16;
        const t = (C & 127) / 128;
        let r = t,
            E = t,
            A = t;
        if (B != 0) {
            if (t < 0.5) {
                m = t * (1 + B);
            } else {
                m = t + B - t * B;
            }
            const o = 2 * t - m;
            let s = D + 1 / 3;
            if (s > 1) {
                s -= 1;
            }
            const z = D;
            let n = D - 1 / 3;
            if (n < 0) {
                n += 1;
            }
            if (6 * s < 1) {
                r = o + (m - o) * 6 * s;
            } else if (2 * s < 1) {
                r = m;
            } else if (3 * s < 2) {
                r = o + (m - o) * (2 / 3 - s) * 6;
            } else {
                r = o;
            }
            if (6 * z < 1) {
                E = o + (m - o) * 6 * z;
            } else if (2 * z < 1) {
                E = m;
            } else if (3 * z < 2) {
                E = o + (m - o) * (2 / 3 - z) * 6;
            } else {
                E = o;
            }
            if (6 * n < 1) {
                A = o + (m - o) * 6 * n;
            } else if (2 * n < 1) {
                A = m;
            } else if (3 * n < 2) {
                A = o + (m - o) * (2 / 3 - n) * 6;
            } else {
                A = o;
            }
        }
        r = Math.pow(r, u);
        E = Math.pow(E, u);
        A = Math.pow(A, u);
        const v = Math.floor(r * 256),
            q = Math.floor(E * 256),
            y = Math.floor(A * 256);
        const x = (v << 16) + (q << 8) + y;
        c[C] = x & 16777215;
    }
}
function k() {
    d = new Uint32Array(512 * 128);
    const u = 0.7 + (Math.random() * 0.03 - 0.015);
    let D = 0;
    for (let E = 0; E < 512; E++) {
        const G = ((E >> 3) / 64 + 1 / 128) * 360;
        const m = (E & 7) / 8 + 1 / 16;
        for (let t = 0; t < 128; t++) {
            const F = t / 128;
            let v = 0,
                r = 0,
                L = 0;
            const K = G / 60;
            const I = Math.floor(K);
            const q = I % 6;
            const H = K - I;
            const A = F * (1 - m);
            const z = F * (1 - H * m);
            const s = F * (1 - (1 - H) * m);
            if (q == 0) {
                v = F;
                r = s;
                L = A;
            } else if (q == 1) {
                v = z;
                r = F;
                L = A;
            } else if (q == 2) {
                v = A;
                r = F;
                L = s;
            } else if (q == 3) {
                v = A;
                r = z;
                L = F;
            } else if (q == 4) {
                v = s;
                r = A;
                L = F;
            } else if (q == 5) {
                v = F;
                r = A;
                L = z;
            }
            v = Math.pow(v, u);
            r = Math.pow(r, u);
            L = Math.pow(L, u);
            const C = Math.floor(v * 256),
                J = Math.floor(r * 256),
                o = Math.floor(L * 256);
            const B = 4278190080 + (C << 16) + (J << 8) + o;
            d[D++] = B;
        }
    }
}
