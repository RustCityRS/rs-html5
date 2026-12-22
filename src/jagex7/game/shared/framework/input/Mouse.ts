// 858 bootstrap.pi (module 283)
export class Mouse {
    declare static member3522: number;
    declare static member3523: number;
    declare static member3524: number;
    static member3525(L) {
        I = L;
    }
    static init(L) {
        elementById = document;
        if (L !== undefined) {
            elementById = document.getElementById(L);
        }
        if (elementById === undefined) {
            throw new Error('1191 ' + L);
        }
        elementById.onmousedown = onmousedown;
        elementById.onmouseup = onmouseup;
        elementById.onmousemove = onmousemove;
        elementById.onmousewheel = onmousewheel;
        elementById.member3526 = x;
        elementById.oncontextmenu = oncontextmenu;
        if (elementById.addEventListener) {
            elementById.addEventListener('touchstart', g, false);
            elementById.addEventListener('touchend', b, false);
            elementById.addEventListener('touchcancel', b, false);
            elementById.addEventListener('touchleave', n, false);
            elementById.addEventListener('touchmove', j, false);
        }
    }
    static resetPool() {
        elementById.onmousedown = null;
        elementById.onmouseup = null;
        elementById.onmousemove = null;
        elementById.onmousewheel = null;
        elementById.member3526 = null;
        elementById.oncontextmenu = null;
        if (elementById.removeEventListener) {
            elementById.removeEventListener('touchstart', null, false);
            elementById.removeEventListener('touchend', null, false);
            elementById.removeEventListener('touchcancel', null, false);
            elementById.removeEventListener('touchleave', null, false);
            elementById.removeEventListener('touchmove', null, false);
        }
    }
    static member3527(L) {
        if (J[L]) {
            return true;
        } else {
            return false;
        }
    }
    static member3528() {
        for (let L = 0; L < J.length; L++) {
            if (J[L]) {
                return true;
            }
        }
        return false;
    }
    static member3529() {
        return {
            x: s,
            y: r
        };
    }
    static member3530() {
        if (G === A) {
            return undefined;
        }
        return u[G];
    }
    static member3531() {
        if (G !== A) {
            G++;
            if (G >= u.length) {
                G = 0;
            }
        }
    }
    static member3532() {
        const L = {
            x: s - F,
            y: r - E
        };
        F = s;
        E = r;
        return L;
    }
    static member3533() {
        const L = t;
        t = 0;
        return L;
    }
    static member3534() {
        if (m === q) {
            return undefined;
        }
        const L = C[m];
        m++;
        if (m >= C.length) {
            m = 0;
        }
        return L;
    }
}
var elementById;
Mouse.member3522 = 0;
Mouse.member3523 = 1;
Mouse.member3524 = 2;
var s = -1,
    r = -1;
var J = [false, false, false];
var F, E;
let I = Mouse.member3523;
var t = 0;
var u = new Array(10);
var A = 0;
var G = 0;
var C = new Array(100);
var q = 0;
var m = 0;
const k = Mouse.member3527;
const h = Mouse.member3528;
const e = Mouse.member3529;
const d = Mouse.member3530;
const c = Mouse.member3531;
const a = Mouse.member3532;
const K = Mouse.member3533;
var onmousedown = function (L) {
    z(L.clientX, L.clientY, L.button);
    L.preventDefault();
    window.focus();
};
var onmouseup = function (L) {
    J[L.button] = false;
    L.preventDefault();
};
var onmousemove = function (M) {
    const boundingClientRect = elementById.getBoundingClientRect();
    s = M.clientX - boundingClientRect.left;
    r = M.clientY - boundingClientRect.top;
    C[q] = {
        x: s,
        y: r,
        member3535: M.timeStamp
    };
    q++;
    if (q >= C.length) {
        q = 0;
    }
    if (q === m) {
        m++;
        if (m >= C.length) {
            m = 0;
        }
    }
    M.preventDefault();
};
var onmousewheel = function (L) {
    t += L.wheelDelta;
    L.preventDefault();
};
var x = function (M) {
    for (let L = 0; L < J.length; L++) {
        J[L] = false;
    }
};
var oncontextmenu = function (L) {
    return false;
};
var g = function (L) {
    const M = L.targetTouches[0];
    z(M.pageX, M.pageY, I);
    s = M.pageX;
    r = M.pageY;
    L.preventDefault();
};
var b = function (L) {
    J[I] = false;
    L.preventDefault();
};
var n = function (L) {};
var j = function (L) {
    const M = L.targetTouches[0];
    s = M.pageX;
    r = M.pageY;
    L.preventDefault();
};
var z = function (L, O, M) {
    const boundingClientRect = elementById.getBoundingClientRect();
    L -= boundingClientRect.left;
    O -= boundingClientRect.top;
    J[M] = true;
    F = L;
    E = O;
    u[A] = {
        position: {
            x: s,
            y: r
        },
        button: M,
        timeStamp: Date.now()
    };
    A++;
    if (A >= u.length) {
        A = 0;
    }
    if (A === G) {
        G++;
        if (G >= u.length) {
            G = 0;
        }
    }
};
