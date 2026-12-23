// 858 bootstrap.bjv (module 278)
interface DebugWindowOptions {
    url: string;
    member3440: string;
}

type DocumentListener = (document: Document) => void;
let options: DebugWindowOptions | undefined;
const listeners: DocumentListener[] = [];

export class DebugMonitor {
    static document = document;

    static member3439(settings: DebugWindowOptions): void {
        options = settings;
    }

    static open() {
        if (options === undefined) {
            throw new Error('860 ');
        }
        debugWindow = window.open(options.url, options.url, options.member3440 + b());
    }

    static close() {
        if (debugWindow !== undefined) {
            debugWindow.close();
        }
    }

    static member3441() {
        if (debugWindow === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    static isOpen() {
        return debugWindow !== undefined;
    }

    static member3442(z: string) {
        localStorage[z + v] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            j();
            localStorage[z + s] = e;
            localStorage[z + x] = c;
            localStorage[z + r] = k;
            localStorage[z + t] = h;
        }
    }

    static member3443(A: string) {
        const z = localStorage[A + v] === 'true';
        e = a(A + s);
        c = a(A + x);
        k = a(A + r);
        h = a(A + t);
        if (z) {
            DebugMonitor.open();
        }
    }

    static member3444(listener: DocumentListener): void {
        listener(DebugMonitor.document);
        listeners.push(listener);
    }
}
const i = 'debugMonitor.';
const v = i + 'open';
const s = i + 'top';
const x = i + 'left';
const r = i + 'width';
const t = i + 'height';
let e: number | undefined, c: number | undefined, k: number | undefined, h: number | undefined;
let debugWindow: Window | null | undefined;

function n() {
    for (let z = 0; z < listeners.length; z++) {
        listeners[z](DebugMonitor.document);
    }
}
function d() {
    DebugMonitor.document = debugWindow.document;
    n();
}
function q() {
    j();
    debugWindow = undefined;
    DebugMonitor.document = document;
    n();
}
function g(z: MessageEvent) {
    if (z.data === 'loaded') {
        d();
    } else if (z.data === 'beforeUnload') {
        q();
    }
}
if (window.addEventListener) {
    window.addEventListener('message', g);
}
function j() {
    e = debugWindow.screenTop;
    c = debugWindow.screenLeft;
    k = debugWindow.innerWidth;
    h = debugWindow.innerHeight;
}
function b() {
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
}
function a(z: string) {
    const A: string | undefined = localStorage[z];
    if (A === undefined || A === 'undefined') {
        return undefined;
    }
    return parseInt(A);
}
