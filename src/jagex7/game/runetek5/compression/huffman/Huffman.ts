// 858 bootstrap.xq (module 790)
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

export class Huffman {
    static init(q: typeof Js5ResourceProvider, n: Js5ArchiveSettings, o: string) {
        k = q;
        d = n;
        b = o;
    }

    static ready() {
        let o: number;

        if (i !== undefined) {
            return true;
        }
        if (!k.indexReady(d)) {
            return false;
        }
        const groupId = k.getIndex(d).getGroupId(b);
        const file = k.getFile(d, groupId, 0, Js5FetchPriority.COPY);
        if (file === undefined) {
            throw new Error('1301 ');
        }
        if (file === null) {
            return false;
        }
        m = [];
        while (file.getPos() < file.getSize()) {
            m.push(file.g1());
        }
        const C = m.length;
        i = new Array(C);
        e = [0];
        let q = 0;
        const n: number[] = [];
        for (let A = 0; A <= 32; A++) {
            n[A] = 0;
        }
        for (let v = 0; v < C; v++) {
            const E = m[v];
            if (E === 0) {
                continue;
            }
            const s: number = n[E];
            i[v] = s;
            const D = 1 << (32 - E);

            if ((s & D) !== 0) {
                o = n[E - 1];
            } else {
                o = s | D;
                for (let r = E - 1; r >= 1; r--) {
                    const u: number = n[r];
                    if (u === s) {
                        const B = 1 << (32 - r);
                        if ((u & B) !== 0) {
                            n[r] = n[r - 1];
                            break;
                        } else {
                            n[r] = u | B;
                        }
                    } else {
                        break;
                    }
                }
            }
            n[E] = o;
            for (let r = E + 1; r <= 32; r++) {
                if (n[r] === s) {
                    n[r] = o;
                }
            }
            let x = 0;
            let y = 1 << 31;
            for (let r = 0; r < E; r++) {
                if ((s & y) !== 0) {
                    if (e[x] === undefined || e[x] === 0) {
                        e[x] = q;
                    }
                    x = e[x];
                } else {
                    x++;
                }
                y >>>= 1;
            }
            e[x] = ~v;
            if (x >= q) {
                q = x + 1;
            }
        }
        for (let r = 0; r < q; r++) {
            if (e[r] === undefined) {
                e[r] = 0;
            }
        }
        return true;
    }

    static encodedLength(o: ArrayLike<number>, r: number, n: number) {
        let q = 0;
        n += r;
        for (; r < n; r++) {
            q += m[o[r]];
        }
        return (q + 7) >> 3;
    }

    static encode$2(o: ArrayLike<number>, z: number, n: number, B: Uint8Array, s: number) {
        let v = 0;
        let x = s << 3;
        n += z;
        let u = 0;
        for (; z < n; z++) {
            x += u;
            const q = o[z];
            const r = i[q];
            u = m[q];
            if (r === undefined) {
                throw new Error('1302 ' + q);
            }
            let y = x >> 3;
            let t = x & 7;
            v &= -t >> 31;
            const A = y + ((t + u - 1) >> 3);
            t += 24;
            B[y] = 255 & (v |= r >>> t);
            if (y >= A) {
                continue;
            }
            y++;
            t -= 8;
            B[y] = 255 & (v = r >>> t);
            if (y >= A) {
                continue;
            }
            y++;
            t -= 8;
            B[y] = 255 & (v = r >>> t);
            if (y >= A) {
                continue;
            }
            y++;
            t -= 8;
            B[y] = 255 & (v = r >>> t);
            if (y >= A) {
                continue;
            }
            y++;
            t -= 8;
            B[y] = 255 & (v = r << -t);
        }
        x += u;
        return ((x + 7) >> 3) - s;
    }

    static decode(x: Uint8Array, r: number, o: Uint8Array, v: number, n: number) {
        let q: number;

        if (n === 0) {
            return 0;
        }
        let t = 0;
        n += v;
        let s: number;
        for (s = r; ; s++) {
            const u = x[s];

            if (u & 128) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 64) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 32) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 16) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 8) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 4) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 2) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
            if ((u & 1) !== 0) {
                t = e[t];
            } else {
                t++;
            }
            if ((q = e[t]) < 0) {
                o[v++] = 255 & ~q;
                if (v >= n) {
                    break;
                }
                t = 0;
            }
        }
        return s + 1 - r;
    }
}
let k: typeof Js5ResourceProvider;
let d: Js5ArchiveSettings;
let b: string;
let i: number[];
let m: number[];
let e: number[];
