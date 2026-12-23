// 858 bootstrap.bcq (module 249)
export interface KeyDown {
    keyCode: number;
    timeStamp: number;
}

export interface KeyPress extends KeyDown {
    keyChar: number;
    shiftDown: boolean;
    controlDown: boolean;
    altDown: boolean;
}

export const Keyboard = {
    KEY_ESCAPE: 13,
    KEY_F1: 1,
    KEY_F2: 2,
    KEY_F3: 3,
    KEY_F4: 4,
    KEY_F5: 5,
    KEY_F6: 6,
    KEY_F7: 7,
    KEY_F8: 8,
    KEY_F9: 9,
    KEY_F10: 10,
    KEY_F11: 11,
    KEY_F12: 12,
    KEY_1: 16,
    KEY_2: 17,
    KEY_3: 18,
    KEY_4: 19,
    KEY_5: 20,
    KEY_6: 21,
    KEY_7: 22,
    KEY_8: 23,
    KEY_9: 24,
    KEY_0: 25,
    KEY_MINUS: 26,
    KEY_EQUALS: 27,
    KEY_Q: 32,
    KEY_W: 33,
    KEY_E: 34,
    KEY_R: 35,
    KEY_T: 36,
    KEY_Y: 37,
    KEY_U: 38,
    KEY_I: 39,
    KEY_O: 40,
    KEY_P: 41,
    KEY_OPEN_BRACKET: 42,
    KEY_CLOSE_BRACKET: 43,
    KEY_A: 48,
    KEY_S: 49,
    KEY_D: 50,
    KEY_F: 51,
    KEY_G: 52,
    KEY_H: 53,
    KEY_J: 54,
    KEY_K: 55,
    KEY_L: 56,
    KEY_SEMICOLON: 57,
    KEY_QUOTE: 58,
    KEY_Z: 64,
    KEY_X: 65,
    KEY_C: 66,
    KEY_V: 67,
    KEY_B: 68,
    KEY_N: 69,
    KEY_M: 70,
    KEY_COMMA: 71,
    KEY_PERIOD: 72,
    KEY_SLASH: 73,
    KEY_TAB: 80,
    KEY_SHIFT: 81,
    KEY_CONTROL: 82,
    KEY_SPACE: 83,
    KEY_ENTER: 84,
    KEY_BACKSPACE: 85,
    KEY_ALT: 86,
    member3085: 59,
    KEY_BACKSLASH: 74,
    KEY_BACKQUOTE: 28,
    KEY_NUMPAD_ADD: 87,
    KEY_NUMPAD_SUBTRACT: 88,
    KEY_NUMPAD_MULTIPLY: 89,
    KEY_NUMPAD_DIVIDE: 90,
    KEY_CLEAR: 91,
    KEY_LEFT: 96,
    KEY_RIGHT: 97,
    KEY_UP: 98,
    KEY_DOWN: 99,
    KEY_INSERT: 100,
    KEY_DELETE: 101,
    KEY_HOME: 102,
    KEY_END: 103,
    KEY_PAGE_UP: 104,
    KEY_PAGE_DOWN: 105,

    init(elementId: string | undefined, trackKeyPresses: boolean, suppressBrowserShortcuts: boolean) {
        let elementById: Document | HTMLElement = document;
        if (elementId !== undefined) {
            elementById = document.getElementById(elementId);
        }
        if (elementById == null) {
            throw new Error('1007 ' + elementId);
        }
        r = trackKeyPresses;
        d = suppressBrowserShortcuts;
        elementById.onkeydown = onkeydown;
        elementById.onkeyup = onkeyup;
        elementById.onkeypress = onkeypress;
        window.onblur = onblur;
    },
    isKeyDown(K: number) {
        if (a[K] !== undefined) {
            return true;
        } else {
            return false;
        }
    },
    isShiftDown() {
        return t;
    },
    isAltDown() {
        return k;
    },
    isLeftControlDown() {
        return m;
    },
    isSpaceDown() {
        return v;
    },
    peekKeyDown() {
        if (D === h) {
            return null;
        } else {
            return J[D];
        }
    },
    advanceKeyDown() {
        if (D !== h) {
            D++;
            if (D >= J.length) {
                D = 0;
            }
        }
    },
    peekKeyPress() {
        if (i === g) {
            return null;
        } else {
            return b[i];
        }
    },
    advanceKeyPress() {
        if (i !== g) {
            i++;
            if (i >= b.length) {
                i = 0;
            }
        }
    },
    getHeldKeyCount() {
        return o;
    }
} as const;
let d = false;
let q: number;
let a = new Array<boolean | undefined>(512);
let t = false;
let k = false;
let m = false;
let v = false;
const J = new Array<KeyDown>(10);
let D = 0;
let h = 0;
const b = new Array<KeyPress>(10);
let i = 0;
let g = 0;
let r = false;
const j = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_BACKSPACE,
    Keyboard.KEY_TAB,
    Keyboard.KEY_ENTER,
    0,
    Keyboard.KEY_CLEAR,
    Keyboard.KEY_ENTER,
    0,
    0,
    Keyboard.KEY_SHIFT,
    Keyboard.KEY_CONTROL,
    Keyboard.KEY_ALT,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_ESCAPE,
    0,
    0,
    0,
    0,
    Keyboard.KEY_SPACE,
    Keyboard.KEY_PAGE_UP,
    Keyboard.KEY_PAGE_DOWN,
    Keyboard.KEY_END,
    Keyboard.KEY_HOME,
    Keyboard.KEY_LEFT,
    Keyboard.KEY_UP,
    Keyboard.KEY_RIGHT,
    Keyboard.KEY_DOWN,
    0,
    0,
    0,
    0,
    Keyboard.KEY_INSERT,
    Keyboard.KEY_DELETE,
    0,
    Keyboard.KEY_0,
    Keyboard.KEY_1,
    Keyboard.KEY_2,
    Keyboard.KEY_3,
    Keyboard.KEY_4,
    Keyboard.KEY_5,
    Keyboard.KEY_6,
    Keyboard.KEY_7,
    Keyboard.KEY_8,
    Keyboard.KEY_9,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_A,
    Keyboard.KEY_B,
    Keyboard.KEY_C,
    Keyboard.KEY_D,
    Keyboard.KEY_E,
    Keyboard.KEY_F,
    Keyboard.KEY_G,
    Keyboard.KEY_H,
    Keyboard.KEY_I,
    Keyboard.KEY_J,
    Keyboard.KEY_K,
    Keyboard.KEY_L,
    Keyboard.KEY_M,
    Keyboard.KEY_N,
    Keyboard.KEY_O,
    Keyboard.KEY_P,
    Keyboard.KEY_Q,
    Keyboard.KEY_R,
    Keyboard.KEY_S,
    Keyboard.KEY_T,
    Keyboard.KEY_U,
    Keyboard.KEY_V,
    Keyboard.KEY_W,
    Keyboard.KEY_X,
    Keyboard.KEY_Y,
    Keyboard.KEY_Z,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_0,
    Keyboard.KEY_1,
    Keyboard.KEY_2,
    Keyboard.KEY_3,
    Keyboard.KEY_4,
    Keyboard.KEY_CLEAR,
    Keyboard.KEY_6,
    Keyboard.KEY_7,
    Keyboard.KEY_8,
    Keyboard.KEY_9,
    Keyboard.KEY_NUMPAD_MULTIPLY,
    Keyboard.KEY_NUMPAD_ADD,
    0,
    Keyboard.KEY_NUMPAD_SUBTRACT,
    Keyboard.KEY_DELETE,
    Keyboard.KEY_NUMPAD_DIVIDE,
    Keyboard.KEY_F1,
    Keyboard.KEY_F2,
    Keyboard.KEY_F3,
    Keyboard.KEY_F4,
    Keyboard.KEY_F5,
    Keyboard.KEY_F6,
    Keyboard.KEY_F7,
    Keyboard.KEY_F8,
    Keyboard.KEY_F9,
    Keyboard.KEY_F10,
    Keyboard.KEY_F11,
    Keyboard.KEY_F12,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_SEMICOLON,
    Keyboard.KEY_EQUALS,
    Keyboard.KEY_COMMA,
    Keyboard.KEY_MINUS,
    Keyboard.KEY_PERIOD,
    Keyboard.KEY_SLASH,
    Keyboard.KEY_BACKQUOTE,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.KEY_OPEN_BRACKET,
    Keyboard.KEY_BACKSLASH,
    Keyboard.KEY_CLOSE_BRACKET,
    Keyboard.KEY_QUOTE,
    Keyboard.KEY_BACKQUOTE,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3085
];

let o = 0;

function onkeydown(L: KeyboardEvent) {
    if (d) {
        if (L.keyCode === 8) {
            L.preventDefault();
        }
        if (L.keyCode === 9) {
            L.preventDefault();
        }
        if (L.keyCode === 190) {
            L.preventDefault();
        }
        if (L.keyCode >= 112 && L.keyCode <= 121) {
            L.preventDefault();
        }
        if (L.keyCode === 123) {
            L.preventDefault();
        }
    }
    if (L.keyCode === 16) {
        t = true;
    } else if (L.keyCode === 17) {
        m = true;
    } else if (L.keyCode === 18) {
        k = true;
    } else if (L.keyCode === 32) {
        v = true;
    }
    let K = L.keyCode;
    if (r) {
        K = j[K];
    }
    if (K === 0) {
        return;
    }
    q = K;
    if (a[K] === undefined) {
        o++;
    }
    a[K] = true;
    J[h] = {
        keyCode: K,
        timeStamp: Date.now()
    };
    h++;
    if (h >= J.length) {
        h = 0;
    }
    if (h === D) {
        D++;
        if (D >= J.length) {
            D = 0;
        }
    }
    if (L.keyCode >= 33 && L.keyCode <= 40) {
        onkeypress(L);
    }
    if (L.keyCode === 46 || L.keyCode === 8 || L.keyCode === 9 || L.keyCode === 27) {
        onkeypress(L);
    }
    if (L.keyCode >= 112 && L.keyCode <= 123) {
        onkeypress(L);
    }
    if (L.keyCode === 190) {
        onkeypress({
            charCode: 46
        });
    }
}
function onkeyup(L: KeyboardEvent) {
    if (L.keyCode === 16) {
        t = false;
    } else if (L.keyCode === 17) {
        m = false;
    } else if (L.keyCode === 18) {
        k = false;
    } else if (L.keyCode === 32) {
        v = false;
    }
    let K = L.keyCode;
    if (r) {
        K = j[K];
    }
    if (K === 0) {
        return;
    }
    if (a[K] !== undefined) {
        o--;
    }
    a[K] = undefined;
}
function onkeypress(K: Pick<KeyboardEvent, 'charCode'>) {
    b[g] = {
        keyCode: q,
        keyChar: K.charCode,
        shiftDown: t,
        controlDown: m,
        altDown: k,
        timeStamp: Date.now()
    };
    g++;
    if (g >= b.length) {
        g = 0;
    }
    if (g === i) {
        i++;
        if (i >= b.length) {
            i = 0;
        }
    }
}
function onblur() {
    t = false;
    k = false;
    m = false;
    a = new Array<boolean | undefined>(512);
    o = 0;
    D = h = 0;
    i = g = 0;
}
