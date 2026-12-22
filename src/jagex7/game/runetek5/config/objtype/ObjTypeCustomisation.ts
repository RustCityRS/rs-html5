// 858 bootstrap.bka (module 482)
import { ObjWearModels } from './ObjWearModels';
export function ObjTypeCustomisation(h) {
    const n = {} as {
        getManWear: () => any;
        getWomanWear: () => any;
        getRecolD: () => any;
        getRetexD: () => any;
        equals: (j?: any) => boolean;
    };
    const u = 1 << 0;
    const c = 1 << 1;
    const t = 1 << 2;
    const v = 1 << 3;
    let objWearModels = null;
    n.getManWear = function () {
        return objWearModels;
    };
    let r = null;
    n.getWomanWear = function () {
        return r;
    };
    let b = null;
    n.getRecolD = function () {
        return b;
    };
    let i = null;
    n.getRetexD = function () {
        return i;
    };
    if (h.member7820 !== undefined && h.packet !== undefined) {
        const q = h.member7820;
        const packet = h.packet;
        let manWear = q.getManWear();
        if (manWear !== null) {
            objWearModels = manWear.clone();
        } else {
            objWearModels = new ObjWearModels({});
        }
        manWear = q.getWomanWear();
        if (manWear != null) {
            r = manWear.clone();
        } else {
            r = new ObjWearModels({});
        }
        if (q.getRecolD() !== null) {
            b = q.getRecolD().slice(0);
        }
        if (q.getRetexD() !== null) {
            i = q.getRetexD().slice(0);
        }
        const d = packet.g1();
        if ((d & u) !== 0) {
            objWearModels.setWear1(packet.gSmart2or4null());
            r.setWear1(packet.gSmart2or4null());
            if (q.getManWear().getWear2() !== -1 || q.getWomanWear().getWear2() !== -1) {
                objWearModels.setWear2(packet.gSmart2or4null());
                r.setWear2(packet.gSmart2or4null());
            }
            if (q.getManWear().getWear3() !== -1 || q.getWomanWear().getWear3() !== -1) {
                objWearModels.setWear3(packet.gSmart2or4null());
                r.setWear3(packet.gSmart2or4null());
            }
        }
        if ((d & c) !== 0) {
            objWearModels.setHead1(packet.gSmart2or4null());
            r.setHead1(packet.gSmart2or4null());
            if (q.getManWear().getHead2() !== -1 || q.getWomanWear().getHead2() !== -1) {
                objWearModels.setHead2(packet.gSmart2or4null());
                r.setHead2(packet.gSmart2or4null());
            }
        }
        if ((d & t) !== 0) {
            var k = packet.g2();
            var g = new Array(4);
            g[0] = k & 15;
            g[1] = (k >> 4) & 15;
            g[2] = (k >> 8) & 15;
            g[3] = (k >> 12) & 15;
            for (var o = 0; o < 4; o++) {
                if (g[o] !== 15) {
                    b[g[o]] = packet.g2();
                }
            }
        }
        if ((d & v) !== 0) {
            var k = packet.g1();
            var g = new Array(2);
            g[0] = k & 15;
            g[1] = (k >> 4) & 15;
            for (var o = 0; o < 2; o++) {
                if (g[o] !== 15) {
                    i[g[o]] = packet.g2();
                }
            }
        }
    } else {
        throw new Error('887 ');
    }
    const a = function (y, x) {
        if (y === undefined) {
            return x === undefined;
        }
        if (x === undefined) {
            return false;
        }
        if (y === null) {
            return x === null;
        }
        if (x === null) {
            return false;
        }
        if (y.length !== x.length) {
            return false;
        }
        for (let j = 0; j < y.length; j++) {
            if (y[j] !== x[j]) {
                return false;
            }
        }
        return true;
    };
    n.equals = function (j) {
        if (j === null || j === undefined) {
            return false;
        }
        if (!objWearModels.equals(j.getManWear())) {
            return false;
        }
        if (!r.equals(j.getWomanWear())) {
            return false;
        }
        if (!a(b, j.getRecolD())) {
            return false;
        }
        if (!a(i, j.getRetexD())) {
            return false;
        }
        return true;
    };
    h = undefined;
    return n;
}
