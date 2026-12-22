// 858 bootstrap.cz (module 322)
export const vec2 = {} as {
    create: typeof i;
    set: typeof j;
    add: typeof n;
    subtract: typeof e;
    multiply: typeof m;
    negate: typeof o;
    scale: typeof d;
    normalize: typeof h;
    length: typeof a;
    distance: typeof c;
    str: typeof k;
    dot: typeof b;
};
const i = function (q?: any) {
    const r = new Float32Array(2);
    if (q) {
        r[0] = q[0];
        r[1] = q[1];
    } else {
        r[0] = r[1] = 0;
    }
    return r;
};
vec2.create = i;
const j = function (q, r) {
    r[0] = q[0];
    r[1] = q[1];
    return r;
};
vec2.set = j;
const n = function (q, r, s?: any) {
    if (!s || q === s) {
        q[0] += r[0];
        q[1] += r[1];
        return q;
    }
    s[0] = q[0] + r[0];
    s[1] = q[1] + r[1];
    return s;
};
vec2.add = n;
const e = function (q, r, s?: any) {
    if (!s || q === s) {
        q[0] -= r[0];
        q[1] -= r[1];
        return q;
    }
    s[0] = q[0] - r[0];
    s[1] = q[1] - r[1];
    return s;
};
vec2.subtract = e;
const m = function (q, r, s) {
    if (!s || q === s) {
        q[0] *= r[0];
        q[1] *= r[1];
        return q;
    }
    s[0] = q[0] * r[0];
    s[1] = q[1] * r[1];
    return s;
};
vec2.multiply = m;
const o = function (q, r) {
    if (!r) {
        r = q;
    }
    r[0] = -q[0];
    r[1] = -q[1];
    return r;
};
vec2.negate = o;
const d = function (q, r, s) {
    if (!s || q === s) {
        q[0] *= r;
        q[1] *= r;
        return q;
    }
    s[0] = q[0] * r;
    s[1] = q[1] * r;
    return s;
};
vec2.scale = d;
const h = function (r, u) {
    if (!u) {
        u = r;
    }
    var q = r[0],
        t = r[1],
        s = Math.sqrt(q * q + t * t);
    if (!s) {
        u[0] = 0;
        u[1] = 0;
        return u;
    } else if (s === 1) {
        u[0] = q;
        u[1] = t;
        return u;
    }
    s = 1 / s;
    u[0] = q * s;
    u[1] = t * s;
    return u;
};
vec2.normalize = h;
const a = function (r) {
    const q = r[0],
        s = r[1];
    return Math.sqrt(q * q + s * s);
};
vec2.length = a;
const c = function (r, s) {
    const q = s[0] - r[0],
        t = s[1] - r[1];
    return Math.sqrt(q * q + t * t);
};
vec2.distance = c;
const k = function (q) {
    return '[' + q[0] + ', ' + q[1] + ']';
};
vec2.str = k;
const b = function (q, r) {
    return q[0] * r[0] + q[1] * r[1];
};
vec2.dot = b;
