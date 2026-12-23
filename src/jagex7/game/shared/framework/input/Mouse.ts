// 858 bootstrap.pi (module 283)
export class Mouse {
    static readonly member3522 = 0;
    static readonly member3523 = 1;
    static readonly member3524 = 2;

    static member3525(L: number) {
        I = L;
    }

    static init(L: string) {
        elementById = L === undefined ? document.documentElement : document.getElementById(L);
        if (!elementById) {
            throw new Error('1191 ' + L);
        }
        elementById.onmousedown = onmousedown;
        elementById.onmouseup = onmouseup;
        elementById.onmousemove = onmousemove;
        elementById.onmousewheel = onmousewheel;
        window.addEventListener('blur', releaseButtons);
        elementById.oncontextmenu = oncontextmenu;
        if (elementById.addEventListener) {
            elementById.addEventListener('touchstart', onTouchStart, false);
            elementById.addEventListener('touchend', onTouchEnd, false);
            elementById.addEventListener('touchcancel', onTouchEnd, false);

            elementById.addEventListener('touchmove', onTouchMove, false);
        }
    }

    static resetPool() {
        elementById.onmousedown = null;
        elementById.onmouseup = null;
        elementById.onmousemove = null;
        elementById.onmousewheel = null;
        window.removeEventListener('blur', releaseButtons);
        elementById.oncontextmenu = null;
        if (elementById.removeEventListener) {
            elementById.removeEventListener('touchstart', onTouchStart, false);
            elementById.removeEventListener('touchend', onTouchEnd, false);
            elementById.removeEventListener('touchcancel', onTouchEnd, false);

            elementById.removeEventListener('touchmove', onTouchMove, false);
        }
    }

    static member3527(L: number) {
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
let elementById: HTMLElement & { onmousewheel?: ((event: WheelEvent & { wheelDelta: number }) => void) | null };
let s = -1,
    r = -1;
const J = [false, false, false];
let F: number, E: number;
let I = Mouse.member3523;
let t = 0;
const u = new Array<{ position: { x: number; y: number }; button: number; timeStamp: number }>(10);
let A = 0;
let G = 0;
const C = new Array<{ x: number; y: number; member3535: number }>(100);
let q = 0;
let m = 0;

function onmousedown(L: MouseEvent) {
    z(L.clientX, L.clientY, L.button);
    L.preventDefault();
    window.focus();
}
function onmouseup(L: MouseEvent) {
    J[L.button] = false;
    L.preventDefault();
}
function onmousemove(M: MouseEvent) {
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
}
function onmousewheel(L: WheelEvent & { wheelDelta: number }) {
    t += L.wheelDelta;
    L.preventDefault();
}
function releaseButtons() {
    for (let L = 0; L < J.length; L++) {
        J[L] = false;
    }
}
function oncontextmenu() {
    return false;
}
function onTouchStart(L: TouchEvent) {
    const M = L.targetTouches[0];
    z(M.pageX, M.pageY, I);
    s = M.pageX;
    r = M.pageY;
    L.preventDefault();
}
function onTouchEnd(L: TouchEvent) {
    J[I] = false;
    L.preventDefault();
}

function onTouchMove(L: TouchEvent) {
    const M = L.targetTouches[0];
    s = M.pageX;
    r = M.pageY;
    L.preventDefault();
}
function z(L: number, O: number, M: number) {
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
}
