// 858 bootstrap.bjv (module 278)
export class DebugMonitor {
    declare static document: typeof document;
    static member3439(z) {
        u = z;
    }
    static open() {
        if (u === undefined) {
            throw new Error('860 ');
        }
        m = window.open(u.url, u.url, u.member3440 + b());
    }
    static close() {
        if (m !== undefined) {
            m.close();
        }
    }
    static member3441() {
        if (m === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }
    static isOpen() {
        return m !== undefined;
    }
    static member3442(z) {
        localStorage[z + v] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            j();
            localStorage[z + s] = e;
            localStorage[z + x] = c;
            localStorage[z + r] = k;
            localStorage[z + t] = h;
        }
    }
    static member3443(A) {
        const z = localStorage[A + v] === 'true';
        e = a(A + s);
        c = a(A + x);
        k = a(A + r);
        h = a(A + t);
        if (z) {
            DebugMonitor.open();
        }
    }
    static member3444(z) {
        z(DebugMonitor.document);
        y.push(z);
    }
}
const i = 'debugMonitor.';
var v = i + 'open';
var s = i + 'top';
var x = i + 'left';
var r = i + 'width';
var t = i + 'height';
var u;
var e, c, k, h;
var m;
var y = [];
DebugMonitor.document = document;
const n = function () {
    for (let z = 0; z < y.length; z++) {
        y[z](DebugMonitor.document);
    }
};
const d = function () {
    DebugMonitor.document = m.document;
    n();
};
const q = function () {
    j();
    m = undefined;
    DebugMonitor.document = document;
    n();
};
const g = function (z) {
    if (z.data === 'loaded') {
        d();
    } else if (z.data === 'beforeUnload') {
        q();
    }
};
if (window.addEventListener) {
    window.addEventListener('message', g);
}
var j = function () {
    e = m.screenTop;
    c = m.screenLeft;
    k = m.innerWidth;
    h = m.innerHeight;
};
var b = function () {
    let z = '';
    if (e !== undefined) {
        z += ',top=' + e;
    }
    if (c !== undefined) {
        z += ',left=' + c;
    }
    if (k !== undefined) {
        z += ',width=' + k;
    }
    if (h !== undefined) {
        z += ',height=' + h;
    }
    return z;
};
var a = function (z) {
    const A = localStorage[z];
    if (A === undefined || A === 'undefined') {
        return undefined;
    }
    return parseInt(A);
};
