// 858 bootstrap.bfh (module 714)
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { EffectAnimConstants } from './EffectAnimConstants';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
export function EffectAnimType(k) {
    const r = {} as {
        getID: () => any;
        getSeq: () => number;
        member8347: () => boolean;
        member8349: () => boolean;
        member4383: () => boolean;
        decode: (B?: any) => void;
        member6958: (F?: any, E?: any, D?: any) => any;
        member2008: () => any;
    };
    let y;
    let b;
    r.getID = function () {
        return b;
    };
    if (k.myID !== undefined && k.myList !== undefined) {
        b = k.myID;
        y = k.myList;
    } else {
        throw new Error('1440 ');
    }
    let h;
    let s = -1;
    r.getSeq = function () {
        return s;
    };
    let u;
    let g;
    let t;
    let d;
    let v = 1;
    let n = 1;
    let e = 0;
    let x = false;
    r.member8347 = function () {
        return x;
    };
    let c = HillChange.member1852;
    r.member8349 = function () {
        return c === HillChange.ROTATE$1;
    };
    let m;
    let i = true;
    r.member4383 = function () {
        return i;
    };
    r.decode = function (packet) {
        while (true) {
            const A = packet.g1();
            if (A === undefined) {
                throw new Error('1441 ');
                break;
            }
            if (A === 0) {
                break;
            }
            o(packet, A);
        }
    };
    const q = r.decode;
    var o = function (packet, B) {
        if (B === 1) {
            h = packet.gSmart2or4null();
        } else if (B === 2) {
            s = packet.gSmart2or4null();
        } else if (B === 4) {
            v = packet.g2() / EffectAnimConstants.member7149;
        } else if (B === 5) {
            n = packet.g2() / EffectAnimConstants.member7149;
        } else if (B === 6) {
            e = packet.g2();
        } else if (B === 7) {
            packet.g1();
        } else if (B === 8) {
            packet.g1();
        } else if (B === 9) {
            c = HillChange.ROTATE$1;
            m = EffectAnimConstants.member7150;
        } else if (B === 10) {
            x = true;
        } else if (B === 15) {
            c = HillChange.ROTATE$1;
            m = packet.g2();
        } else if (B === 16) {
            c = HillChange.ROTATE$1;
            m = packet.g4();
        } else if (B === 40) {
            const C = packet.g1();
            u = new Float32Array(C);
            g = new Float32Array(C);
            for (var A = 0; A < C; A++) {
                u[A] = packet.g2();
                g[A] = packet.g2();
            }
        } else if (B === 41) {
            const D = packet.g1();
            t = new Float32Array(D);
            d = new Float32Array(D);
            for (var A = 0; A < D; A++) {
                t[A] = packet.g2();
                d[A] = packet.g2();
            }
        } else if (B === 44) {
            packet.g2();
        } else if (B === 45) {
            packet.g2();
        } else if (B === 46) {
            i = false;
        }
    };
    r.member6958 = function (F, E, D) {
        var C = null;
        var C = y.member9861().find(h);
        if (C === null) {
            const B = j();
            if (B === null) {
                return null;
            }
            const A = {} as { member9994: any };
            A.member9994 = B;
            C = new ModelRT7(B, undefined, F);
            y.member9861().put(C, 1, h);
        }
        return C;
    };
    const z = r.member6958;
    r.member2008 = function () {
        let model = y.member9862().find(h);
        if (model === null) {
            if (!y.getResourceProvider().fileReady(Js5Archive.JS5_MODELS, h, 0)) {
                return null;
            }
            model = new Model(y.getResourceProvider().getFile(Js5Archive.JS5_MODELS, h, 0, Js5FetchPriority.member840));
            if (model.member2197() < 13) {
                model.member2226(2);
            }
            if (u !== undefined) {
                model.member2228(u, g);
            }
            if (t !== undefined) {
                model.member2230(t, d);
            }
            if (v !== 1 || n !== 1) {
                model.scale(v, n, v);
            }
            y.member9862().put(model, 1, h);
        }
        return model;
    };
    var j = r.member2008;
    k = undefined;
    return r;
}
