// 858 bootstrap.vh (module 701)
import { GUIBase } from './GUIBase';
export const DummyGUIManager = GUIBase();
let rt7Core;
let e = false;
DummyGUIManager.member3766 = function () {
    e = !e;
};
DummyGUIManager.init = function (i) {
    rt7Core = i.rt7Core;
};
const h = DummyGUIManager.init;
DummyGUIManager.member3767 = function (j, n, k, i, m) {
    if (e) {
        return;
    }
    if (!rt7Core.isClipped(j, n, j + k, n + i)) {
        return;
    }
    rt7Core.fillRect(j, n, k, i, m);
};
const b = DummyGUIManager.member3767;
DummyGUIManager.member3594 = function (o, m, i, s, n, t, r, q, k, j) {
    c(o, m, o + i, m + s, n, t, r, q, k, j);
};
const a = DummyGUIManager.member3594;
DummyGUIManager.member3771 = function (j, o, m, i, k, n) {
    m--;
    i--;
    b(j, o, m, k, n);
    b(j, o + i, m + 1, k, n);
    b(j, o, k, i, n);
    b(j + m, o, k, i, n);
};
DummyGUIManager.member3772 = function (i, n, k, j, m) {
    b(i, n, j, k, m);
};
DummyGUIManager.member3595 = function (i, n, k, j, m) {
    b(i, n, k, j, m);
};
DummyGUIManager.member3598 = function (t, j, r, i, n, s, q, o, m, k) {
    c(t, j, r, i, n, s, q, o, m, k);
};
DummyGUIManager.member3774 = function (t, j, r, i, n, s, q, o, m, k) {
    c(t, j, r, i, n, s, q, o, m, k);
};
DummyGUIManager.member3612 = function (C, D, A, z, B, r, q, n, k, v) {
    const i = v.getWidth() * Math.abs(n - r);
    const E = v.getHeight() * Math.abs(k - q);
    const s = A - C;
    const j = z - D;
    const o = Math.ceil(s / i);
    const m = Math.ceil(j / E);
    for (let u = 0; u < o; u++) {
        for (let t = 0; t < m; t++) {
            c(C + u * i, D + t * E, C + u * i + i, D + t * E + E, B, r, q, n, k, v);
        }
    }
};
var c = function (u, k, s, i, o, t, r, q, n, m) {
    if (m === null) {
        b(u, k, s - u, i - k, o);
        return;
    }
    if (!rt7Core.isClipped(u, k, s, i)) {
        return;
    }
    const j = m.member561();
    rt7Core.member9884(j, m.getWidth(), m.getHeight(), u, k, s, i, t, r, q, n);
};
DummyGUIManager.member1630 = function () {};
