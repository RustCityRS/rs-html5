// 858 f.dgq, g.frv, bootstrap.sn (module 135)
import { RectanglePacker } from '../../../../math/rectanglepacker/RectanglePacker';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
export function SpriteAtlasManager(e) {
    const t = {} as {
        getID: () => any;
        member1277: () => any;
        member1278: () => boolean;
        member1276: () => any;
        member1279: (z?: any) => void;
        member1281: (A?: any) => void;
        member1283: typeof k;
        member1284: (A?: any, z?: any) => any;
        member1285: (z?: any) => any;
        member1286: () => any[];
        member1289: (A?: any, z?: any, B?: any) => void;
        member1297: () => any;
        mainLogic: (z?: any) => void;
        getTextureId: typeof n;
        destroy: () => void;
    };
    let rt7Core;
    let b;
    const j = 2048;
    const c = 15000;
    let i;
    let s;
    t.getID = function () {
        return s;
    };
    const o = {} as Record<string, any>;
    const g = {} as Record<string, any>;
    const d = {} as Record<string, any>;
    let texture2D;
    t.member1277 = function () {
        return texture2D;
    };
    t.member1278 = function () {
        return false;
    };
    t.member1276 = function () {
        return i.member1276();
    };
    t.member1279 = function (z) {
        const A = z.member1280;
        if (g[A] === undefined) {
            g[A] = new Array(0);
        } else if (g[A].length === 0 && d[A] !== undefined) {
            delete d[A];
        }
        g[A].push(z);
    };
    t.member1281 = function (A) {
        const B = A.member1280;
        if (--o[B].referencers < 1) {
            v(B);
        }
        for (let z = 0; z < g[B].length; z++) {
            if (g[B][z] === A) {
                g[B].splice(z, 1);
                break;
            }
        }
        if (g[B].length === 0) {
            v(B);
        }
    };
    const k = function (z) {
        return o[z] !== undefined;
    };
    t.member1283 = k;
    t.member1284 = function (A, z) {
        return i.member1271(A, z);
    };
    t.member1285 = function (z) {
        return o[z];
    };
    t.member1286 = function () {
        const A = new Array(0);
        for (let z in o) {
            if (d[z] === undefined) {
                A.push({
                    member1280: z,
                    member1287: o[z],
                    member1288: g[z]
                });
            }
        }
        return A;
    };
    t.member1289 = function (A, z, B) {
        texture2D.updateRegion(A.x, A.y, A.w, A.h, false, new Uint8Array(B.rgba));
        o[z] = {
            member1290: A.x,
            member1291: A.y,
            member1292: A.w,
            member1293: A.h,
            member493: (A.x + B.member1294) / j,
            member495: (A.x + A.w - B.member1294) / j,
            member494: (A.y + B.member1294) / j,
            member496: (A.y + A.h - B.member1294) / j,
            member1295: B.member1295,
            member1294: B.member1294,
            member1296: A.id
        };
    };
    var v = function (z) {
        d[z] = Date.now() + c;
    };
    const h = function (A) {
        const z = o[A];
        i.member1273(z.member1296);
        delete o[A];
    };
    t.member1297 = function () {
        const B = new Array(0);
        const z = new Array(0);
        for (let A in o) {
            if (d[A] !== undefined) {
                B.push(o[A].member1296);
            } else {
                z.push(o[A].member1296);
            }
        }
        return {
            available: i.member1274(),
            member1298: i.member1275(z),
            member1299: i.member1275(B)
        };
    };
    t.mainLogic = function (z) {
        for (let A in d) {
            if (d[A] < z) {
                h(A);
                delete d[A];
            }
        }
    };
    const r = function () {};
    const n = function () {
        return texture2D.getTextureId();
    };
    t.getTextureId = n;
    const y = function () {
        i = RectanglePacker({
            width: j,
            height: j
        });
    };
    t.destroy = function () {
        texture2D.destroy();
    };
    if (e.rt7Core !== undefined && e.textureManager !== undefined && e.id !== undefined) {
        rt7Core = e.rt7Core;
        b = e.textureManager;
        s = e.id;
        y();
        const x = j * j;
        const q = new Uint32Array(x);
        texture2D = new Texture2D(rt7Core, j, j, q.buffer, false, true, true, false);
        texture2D.uploadState();
    } else {
        throw new Error('1562 ');
    }
    e = undefined;
    return t;
}
