// 858 bootstrap.eb (module 281)
export class GamepadInput {
    declare static member3465: number;
    declare static member3466: number;
    declare static member3467: number;
    declare static member3468: number;
    declare static member3469: number;
    declare static member3470: number;
    declare static member3471: number;
    declare static member3472: any;
    declare static member3473: number;
    declare static member3474: number;
    declare static member3475: number;
    declare static member3476: number;
    declare static member3477: number;
    declare static member3478: number;
    declare static member3479: number;
    declare static member3480: number;
    declare static member3481: number;
    declare static member3482: number;
    declare static member3483: number;
    declare static member3484: number;
    declare static member3485: number;
    declare static member3486: number;
    declare static member3487: number;
    declare static member3488: number;
    declare static member3489: number;
    declare static member3490: number;
    declare static member3491: number;
    declare static member3492: number;
    declare static member3493: number;
    declare static member3494: number;
    declare static member3495: number;
    declare static member3496: number;
    declare static member3497: number;
    declare static member3498: number;
    declare static member3499: number;
    declare static member3500: number;
    declare static member3501: number;
    declare static member3502: number;
    declare static member3503: number;
    declare static member3504: number;
    declare static member3505: number;
    declare static member3506: number;
    declare static member3507: number;
    declare static member3508: number;
    declare static init: typeof d;
    declare static service: typeof b;
    static member3464() {
        return a;
    }
    static member3509(t) {
        if (t !== undefined) {
            return j[t];
        }
        return j;
    }
    static member3510(): number[];
    static member3510(axis: number): number;
    static member3510(t?: number): number | number[] {
        if (t !== undefined) {
            return q[t] / GamepadInput.member3470;
        }
        return q;
    }
    static member3511(t?: any) {
        if (t !== undefined) {
            return n[t];
        }
        return n;
    }
    static member3512() {
        return k;
    }
    static member3513() {
        return s;
    }
    static member3515() {
        if (e === i) {
            return undefined;
        } else {
            return c[e];
        }
    }
    static member3516() {
        if (e !== i) {
            e++;
            if (e >= c.length) {
                e = 0;
            }
        }
    }
}
var a = 0.2;
GamepadInput.member3465 = 0;
GamepadInput.member3466 = 1;
GamepadInput.member3467 = 2;
GamepadInput.member3468 = 3;
GamepadInput.member3469 = 4;
GamepadInput.member3470 = 32767;
GamepadInput.member3471 = -32768;
GamepadInput.member3472 = GamepadInput.member3470 / 5;
GamepadInput.member3473 = 0;
GamepadInput.member3474 = 1;
GamepadInput.member3475 = 2;
GamepadInput.member3476 = 255;
GamepadInput.member3477 = 0;
GamepadInput.member3478 = 1;
GamepadInput.member3479 = 2;
GamepadInput.member3480 = 3;
GamepadInput.member3481 = 4;
GamepadInput.member3482 = 5;
GamepadInput.member3483 = 6;
GamepadInput.member3484 = 7;
GamepadInput.member3485 = 8;
GamepadInput.member3486 = 9;
GamepadInput.member3487 = 10;
GamepadInput.member3488 = 11;
GamepadInput.member3489 = 12;
GamepadInput.member3490 = 13;
GamepadInput.member3491 = 14;
GamepadInput.member3492 = 15;
GamepadInput.member3493 = 16;
GamepadInput.member3494 = 12;
GamepadInput.member3495 = 13;
GamepadInput.member3496 = 14;
GamepadInput.member3497 = 15;
GamepadInput.member3498 = 8;
GamepadInput.member3499 = 9;
GamepadInput.member3500 = 5;
GamepadInput.member3501 = 4;
GamepadInput.member3502 = 6;
GamepadInput.member3503 = 7;
GamepadInput.member3504 = 0;
GamepadInput.member3505 = 1;
GamepadInput.member3506 = 2;
GamepadInput.member3507 = 3;
GamepadInput.member3508 = 16;
const d = function () {
    window.ongamepadconnected = ongamepadconnected;
    window.ongamepaddisconnected = ongamepaddisconnected;
};
GamepadInput.init = d;
var j = new Array(GamepadInput.member3493);
var q = new Array(GamepadInput.member3469);
var n = new Array(GamepadInput.member3475);
const g = function (t) {
    if (t === GamepadInput.member3477) {
        return GamepadInput.member3494;
    }
    if (t === GamepadInput.member3478) {
        return GamepadInput.member3495;
    }
    if (t === GamepadInput.member3479) {
        return GamepadInput.member3496;
    }
    if (t === GamepadInput.member3480) {
        return GamepadInput.member3497;
    }
    if (t === GamepadInput.member3481) {
        return GamepadInput.member3498;
    }
    if (t === GamepadInput.member3482) {
        return GamepadInput.member3499;
    }
    if (t === GamepadInput.member3485) {
        return GamepadInput.member3500;
    }
    if (t === GamepadInput.member3486) {
        return GamepadInput.member3501;
    }
    if (t === GamepadInput.member3487) {
        return GamepadInput.member3502;
    }
    if (t === GamepadInput.member3488) {
        return GamepadInput.member3503;
    }
    if (t === GamepadInput.member3489) {
        return GamepadInput.member3504;
    }
    if (t === GamepadInput.member3490) {
        return GamepadInput.member3505;
    }
    if (t === GamepadInput.member3491) {
        return GamepadInput.member3506;
    }
    if (t === GamepadInput.member3492) {
        return GamepadInput.member3507;
    }
};
const b = function () {
    const gamepads = navigator.getGamepads();
    const x = gamepads[0];
    if (x !== undefined && x !== null) {
        for (let u = 0; u < x.buttons.length; u++) {
            var v = x.buttons[u].value;
            if (u === GamepadInput.member3483) {
                n[GamepadInput.member3473] = v * GamepadInput.member3476;
            } else if (u === GamepadInput.member3484) {
                n[GamepadInput.member3474] = v * GamepadInput.member3476;
            } else if (v !== j[u]) {
                h(g(u), v);
                j[u] = v;
            }
        }
        for (let t = 0; t < x.axes.length; t++) {
            var v = x.axes[t];
            if (t === GamepadInput.member3466 || t === GamepadInput.member3468) {
                v = -v;
            }
            q[t] = v * GamepadInput.member3470;
        }
    }
};
GamepadInput.service = b;
var k = 0;
var s = new Array(GamepadInput.member3493);
var c = new Array(GamepadInput.member3493);
var i = 0;
var e = 0;
var h = function (t, u) {
    k += u > 0 ? 1 : -1;
    s[t] = u;
    if (c[i] === undefined) {
        c[i] = {};
    }
    c[i].member3514 = t;
    c[i].value = u;
    i++;
    if (i >= c.length) {
        i = 0;
    }
    if (i === e) {
        e++;
        if (e >= c.length) {
            e = 0;
        }
    }
};
var ongamepadconnected = function (t) {};
var ongamepaddisconnected = function (t) {};
