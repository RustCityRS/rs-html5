// 858 bootstrap.bdt (module 298)
export class mat2 {
    static create(k?: any) {
        const m = new Float32Array(4);
        if (k) {
            m[0] = k[0];
            m[1] = k[1];
            m[2] = k[2];
            m[3] = k[3];
        }
        return m;
    }
    static set(k, m) {
        m[0] = k[0];
        m[1] = k[1];
        m[2] = k[2];
        m[3] = k[3];
        return m;
    }
    static identity(k) {
        if (!k) {
            k = c();
        }
        k[0] = 1;
        k[1] = 0;
        k[2] = 0;
        k[3] = 1;
        return k;
    }
    static transpose(k, n) {
        if (!n || k === n) {
            const m = k[1];
            k[1] = k[2];
            k[2] = m;
            return k;
        }
        n[0] = k[0];
        n[1] = k[2];
        n[2] = k[1];
        n[3] = k[3];
        return n;
    }
    static str(k) {
        return '[' + k[0] + ', ' + k[1] + ', ' + k[2] + ', ' + k[3] + ']';
    }
    static inverse(o, s) {
        if (!s) {
            s = o;
        }
        const n = o[0],
            m = o[1],
            k = o[2],
            r = o[3];
        let q = n * r - k * m;
        if (q === 0) {
            return null;
        }
        q = 1 / q;
        s[0] = r * q;
        s[1] = -m * q;
        s[2] = -k * q;
        s[3] = n * q;
        return s;
    }
    static member3659(n, m, q?: any) {
        if (!q) {
            q = m;
        }
        const k = m[0],
            o = m[1];
        q[0] = k * n[0] + o * n[1];
        q[1] = k * n[2] + o * n[3];
        return q;
    }
    static determinant(k) {
        return k[0] * k[3] - k[1] * k[2];
    }
}
var c = mat2.create;
const h = mat2.set;
const g = mat2.identity;
const j = mat2.transpose;
const i = mat2.str;
const b = mat2.inverse;
const e = mat2.member3659;
const d = mat2.determinant;
