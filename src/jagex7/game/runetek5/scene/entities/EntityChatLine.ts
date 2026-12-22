// 858 bootstrap.bd (module 475)
import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';
const d = [4294902015, 4278190335, 16711935, 16777215, 4278255615, 4294967295];
const c = {
    x: new Array(500),
    y: new Array(500)
};
const a = new Array(4);
export function EntityChatLine(q) {
    const m = {} as { member3608: () => any; member7774: () => any; getEffect: () => any; member7710: () => number; mainDraw: typeof n };
    let e = undefined;
    let o = undefined;
    m.member3608 = function () {
        return o;
    };
    let k = undefined;
    m.member7774 = function () {
        return k;
    };
    let j = undefined;
    m.getEffect = function () {
        return j;
    };
    let h = 0;
    m.member7710 = function () {
        return h;
    };
    let g = undefined;
    let i = 0;
    if (
        q.text !== undefined &&
        q.member7775 !== undefined &&
        q.member7776 !== undefined &&
        q.member7777 !== undefined &&
        q.client !== undefined
    ) {
        o = q.text;
        k = q.member7775;
        j = q.member7776;
        h = q.member7777;
        e = q.client;
    } else {
        throw new Error('1317 ');
    }
    const n = function (F, D, s, t, G) {
        if (g === undefined) {
            g = Date.now();
        }
        if (e.gameStateManager.getGraphicsDefaults().member7778()) {
            let E = 4294902015;
            if (k < 6) {
                E = d[k];
            }
            switch (k) {
                case 6:
                    E = i % 20 < 10 ? 4278190335 : 4294902015;
                    break;
                case 7:
                    E = i % 20 < 10 ? 65535 : 16777215;
                    break;
                case 8:
                    E = i % 20 < 10 ? 11534591 : 2164228351;
                    break;
                case 9:
                    var C = 150 - Math.floor(((Date.now() - g) / (h - g)) * 150);
                    if (C < 50) {
                        E = 4278190335 + 327680 * C;
                    } else if (C < 100) {
                        E = 4294902015 - 83886080 * (C - 50);
                    } else if (C < 150) {
                        E = 16711935 + 1280 * (C - 100);
                    }
                    break;
                case 10:
                    var C = 150 - Math.floor(((Date.now() - g) / (h - g)) * 150);
                    if (C < 50) {
                        E = 4278190335 + 1280 * C;
                    } else if (C < 100) {
                        E = 4278255615 - 83886080 * (C - 50);
                    } else if (C < 150) {
                        E = 65535 + 83886080 * (C - 100) - 1280 * (C - 100);
                    }
                    break;
                case 11:
                    var C = 150 - Math.floor(((Date.now() - g) / (h - g)) * 150);
                    if (C < 50) {
                        E = 4294967295 - 83887360 * C;
                    } else if (C < 100) {
                        E = 16711935 + 83887360 * (C - 50);
                    } else if (C < 150) {
                        E = 4294967295 - 83886080 * (C - 100);
                    }
                    break;
                default:
                    break;
            }
            switch (j) {
                case 1:
                    for (var B = 0; B < o.length; B++) {
                        c.x[B] = 1;
                        c.y[B] = Math.floor(Math.sin(B / 2 + i / 5) * 5);
                    }
                    FontRenderer.member3576(o, F, D, t, s, TextAlignment.member3566, E, 255, undefined, undefined, c);
                    break;
                case 2:
                    for (var B = 0; B < o.length; B++) {
                        c.x[B] = Math.floor(Math.sin(B / 5 + i / 5) * 5);
                        c.y[B] = Math.floor(Math.sin(B / 3 + i / 5) * 5);
                    }
                    FontRenderer.member3576(o, F, D, t, s, TextAlignment.member3566, E, 255, undefined, undefined, c);
                    break;
                case 3:
                    var v = 7 - Math.floor(((Date.now() - g) / (h - g)) * 7);
                    for (var B = 0; B < o.length; B++) {
                        c.x[B] = 1;
                        c.y[B] = Math.floor(Math.sin(B / 1.5 + i) * v);
                    }
                    FontRenderer.member3576(o, F, D, t, s, TextAlignment.member3566, E, 255, undefined, undefined, c);
                    break;
                case 4:
                    var z = s + 50;
                    var C = 2 * z - Math.floor(((Date.now() - g) / (h - g)) * 2 * z);
                    var A = C - z;
                    e.rt7Core.pushClipping();
                    e.rt7Core.setSubClipping(F - 50, D - t.member3569().member3574(), F + 50, D + t.member3569().member3570());
                    FontRenderer.member3572(o, F + A, D, t, s, TextAlignment.member3566, E, 255, undefined, undefined);
                    e.rt7Core.popClipping();
                    break;
                case 5:
                    var C = 150 - Math.floor(((Date.now() - g) / (h - g)) * 150);
                    var r = t.member3569().member3574() + t.member3569().member3570();
                    var u = 0;
                    if (C < 25) {
                        u = ((25 - C) / -25) * r;
                    } else if (C > 125) {
                        u = ((C - 125) / 25) * r;
                    }
                    e.rt7Core.pushClipping();
                    e.rt7Core.setSubClipping(F - s, D, F + s, D + r);
                    FontRenderer.member3572(o, F, D + u, t, s, TextAlignment.member3566, E, 255, undefined, undefined);
                    e.rt7Core.popClipping();
                    break;
                default:
                    FontRenderer.member3572(o, F, D, t, s, TextAlignment.member3566, E, 255, undefined, undefined);
                    break;
            }
            i++;
        } else {
            FontRenderer.member3572(o, F, D, t, s, TextAlignment.member3566, 4294902015, 255, undefined, undefined);
        }
    };
    m.mainDraw = n;
    return m;
}
