// 858 bootstrap.bcq (module 249)
export interface KeyDown {
    keyCode: number;
    timeStamp: number;
}

export interface KeyPress extends KeyDown {
    keyChar: number;
    member3113: boolean;
    member3114: boolean;
    member3115: boolean;
}

export const Keyboard = {
    member3020: 13,
    member3021: 1,
    member3022: 2,
    member3023: 3,
    member3024: 4,
    member3025: 5,
    member3026: 6,
    member3027: 7,
    member3028: 8,
    member3029: 9,
    member3030: 10,
    member3031: 11,
    member3032: 12,
    member3033: 16,
    member3034: 17,
    member3035: 18,
    member3036: 19,
    member3037: 20,
    member3038: 21,
    member3039: 22,
    member3040: 23,
    member3041: 24,
    member3042: 25,
    member3043: 26,
    member3044: 27,
    member3045: 32,
    member3046: 33,
    member3047: 34,
    member3048: 35,
    member3049: 36,
    member3050: 37,
    member3051: 38,
    member3052: 39,
    member3053: 40,
    member3054: 41,
    member3055: 42,
    member3056: 43,
    member3057: 48,
    member3058: 49,
    member3059: 50,
    member3060: 51,
    member3061: 52,
    member3062: 53,
    member3063: 54,
    member3064: 55,
    member3065: 56,
    member3066: 57,
    member3067: 58,
    member3068: 64,
    member3069: 65,
    member3070: 66,
    member3071: 67,
    member3072: 68,
    member3073: 69,
    member3074: 70,
    member3075: 71,
    member3076: 72,
    member3077: 73,
    member3078: 80,
    member3079: 81,
    member3080: 82,
    member3081: 83,
    member3082: 84,
    member3083: 85,
    member3084: 86,
    member3085: 59,
    member3086: 74,
    member3087: 28,
    member3088: 87,
    member3089: 88,
    member3090: 89,
    member3091: 90,
    member3092: 91,
    member3093: 96,
    member3094: 97,
    member3095: 98,
    member3096: 99,
    member3097: 100,
    member3098: 101,
    member3099: 102,
    member3100: 103,
    member3101: 104,
    member3102: 105,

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
    member3103(K: number) {
        if (a[K] !== undefined) {
            return true;
        } else {
            return false;
        }
    },
    member3104() {
        return t;
    },
    member3105() {
        return k;
    },
    isLeftControlDown() {
        return m;
    },
    member3107() {
        return v;
    },
    member3108() {
        if (D === h) {
            return null;
        } else {
            return J[D];
        }
    },
    member3109() {
        if (D !== h) {
            D++;
            if (D >= J.length) {
                D = 0;
            }
        }
    },
    member3110() {
        if (i === g) {
            return null;
        } else {
            return b[i];
        }
    },
    member3111() {
        if (i !== g) {
            i++;
            if (i >= b.length) {
                i = 0;
            }
        }
    },
    member3112() {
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
    Keyboard.member3083,
    Keyboard.member3078,
    Keyboard.member3082,
    0,
    Keyboard.member3092,
    Keyboard.member3082,
    0,
    0,
    Keyboard.member3079,
    Keyboard.member3080,
    Keyboard.member3084,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3020,
    0,
    0,
    0,
    0,
    Keyboard.member3081,
    Keyboard.member3101,
    Keyboard.member3102,
    Keyboard.member3100,
    Keyboard.member3099,
    Keyboard.member3093,
    Keyboard.member3095,
    Keyboard.member3094,
    Keyboard.member3096,
    0,
    0,
    0,
    0,
    Keyboard.member3097,
    Keyboard.member3098,
    0,
    Keyboard.member3042,
    Keyboard.member3033,
    Keyboard.member3034,
    Keyboard.member3035,
    Keyboard.member3036,
    Keyboard.member3037,
    Keyboard.member3038,
    Keyboard.member3039,
    Keyboard.member3040,
    Keyboard.member3041,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3057,
    Keyboard.member3072,
    Keyboard.member3070,
    Keyboard.member3059,
    Keyboard.member3047,
    Keyboard.member3060,
    Keyboard.member3061,
    Keyboard.member3062,
    Keyboard.member3052,
    Keyboard.member3063,
    Keyboard.member3064,
    Keyboard.member3065,
    Keyboard.member3074,
    Keyboard.member3073,
    Keyboard.member3053,
    Keyboard.member3054,
    Keyboard.member3045,
    Keyboard.member3048,
    Keyboard.member3058,
    Keyboard.member3049,
    Keyboard.member3051,
    Keyboard.member3071,
    Keyboard.member3046,
    Keyboard.member3069,
    Keyboard.member3050,
    Keyboard.member3068,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3042,
    Keyboard.member3033,
    Keyboard.member3034,
    Keyboard.member3035,
    Keyboard.member3036,
    Keyboard.member3092,
    Keyboard.member3038,
    Keyboard.member3039,
    Keyboard.member3040,
    Keyboard.member3041,
    Keyboard.member3090,
    Keyboard.member3088,
    0,
    Keyboard.member3089,
    Keyboard.member3098,
    Keyboard.member3091,
    Keyboard.member3021,
    Keyboard.member3022,
    Keyboard.member3023,
    Keyboard.member3024,
    Keyboard.member3025,
    Keyboard.member3026,
    Keyboard.member3027,
    Keyboard.member3028,
    Keyboard.member3029,
    Keyboard.member3030,
    Keyboard.member3031,
    Keyboard.member3032,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3066,
    Keyboard.member3044,
    Keyboard.member3075,
    Keyboard.member3043,
    Keyboard.member3076,
    Keyboard.member3077,
    Keyboard.member3087,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    Keyboard.member3055,
    Keyboard.member3086,
    Keyboard.member3056,
    Keyboard.member3067,
    Keyboard.member3087,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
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
        member3113: t,
        member3114: m,
        member3115: k,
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
