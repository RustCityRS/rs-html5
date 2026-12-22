// 858 bootstrap.bqs (module 352)
import { Js5DiskFileFormat } from './Js5DiskFileFormat';
import { DiskCache } from './DiskCache';
import { Packet } from '../../bytepacking/Packet';
import { Js5CacheStatus } from './Js5CacheStatus';
const v = 1;
const k = 4294967295;
const u = k - v;
const i = false;
const x = false;
const INDEX_FLUSH_DELAY_MS = 1500;
const t = 1000;
const s = 5 * 1024 * 1024;
const n = 300;
const b = 2;
const o = 'version';
const g = 1;
const a = 0;
const m = 1;
const q = 2;
const e = 3;
const h = 4;
const j = 5;
const r = 6;
export function Js5DiskCache(H) {
    const ae = {} as {
        member3238: () => any;
        member773: () => void;
        ready: () => any;
        service: () => void;
        member3228: (au?: any, ay?: any, aq?: any, aw?: any, ax?: any) => void;
        member3965: (ar?: any, at?: any, av?: any) => number;
        member3966: (at?: any, au?: any, ax?: any, aw?: any, ar?: any) => void;
        member3232: (at?: any, av?: any, ax?: any) => void;
        member3237: () => void;
        member9: () => void;
        resetPool: () => void;
    };
    let T;
    let D;
    let an;
    let ai;
    let z;
    let I = false;
    let C;
    const dirtyIndexes = new Set<number>();
    let flushIndexesAt = Infinity;
    let y = 0;
    let W = a;
    let ak;
    ae.member3238 = function () {
        if (T === undefined) {
            return 'No filesystem';
        } else {
            return T.member3238();
        }
    };
    const P = function (aq) {
        let ap = C.getByID(aq).member785();
        if (ap === undefined) {
            ap = 0;
        }
        return ap + v;
    };
    const A = function (ap, aq) {
        return Math.floor(aq / ap.member784());
    };
    const U = function (aq, ar) {
        let ap = aq.getID() + '-';
        if (aq.member784() !== undefined) {
            ap += A(aq, ar) + '-' + aq.member784();
        } else {
            ap += ar + '-1';
        }
        if (aq.isLocalised()) {
            ap += '-' + an.code;
        }
        return ap;
    };
    const ah = function (aq) {
        let ap = aq.getID() + '-index';
        if (aq.isLocalised()) {
            ap += '-' + an.code;
        }
        return ap;
    };
    const R = function () {
        ai = new Array(C.member771() + 1);
        dirtyIndexes.clear();
        flushIndexesAt = Infinity;
    };
    const Z = function (aq, ap) {
        if (ap > u) {
            return P(aq) - 1 + (ap - k);
        }
        return ap;
    };
    const ad = function (av, at, au, ar, aq) {
        let ap = ai[av];
        if (ap === undefined) {
            E(C.getByID(av));
            ap = ai[av];
        }
        at = Z(av, at);
        ap.member3713(at, au, ar, aq);
    };
    const ag = function (ar, aq) {
        const ap = ai[ar];
        if (ap === undefined) {
            return undefined;
        }
        aq = Z(ar, aq);
        return ap.member3712(aq);
    };
    const ac = function (ar, aq) {
        const ap = ai[ar];
        if (ap !== undefined) {
            aq = Z(ar, aq);
            ap.member3714(aq);
        }
    };
    // A group is discoverable on the next page load only once its index is saved.
    // Start the batch on the first change so a busy download cannot postpone it.
    function markIndexDirty(archiveId: number): void {
        if (dirtyIndexes.size === 0) flushIndexesAt = Date.now() + INDEX_FLUSH_DELAY_MS;
        dirtyIndexes.add(archiveId);
    }
    var E = function (ap) {
        const aq = ap.getID();
        ai[aq] = Js5DiskFileFormat(undefined, P(aq));
        markIndexDirty(aq);
    };
    const al = function (aq, av) {
        const ar = aq.getID();
        if (av === undefined || av === null || av.byteLength === 0) {
            return;
        }
        var at = (ai[ar] = Js5DiskFileFormat(av));
        if (at === undefined) {
            throw new Error('1297 ');
        }
        const ax = at.getGroupCount();
        const ap = P(ar);
        if (ax < ap) {
            var at = (ai[ar] = Js5DiskFileFormat(av, ap));
            for (let aw = 0; aw < v; aw++) {
                var au = at.member3712(ax - 1 - aw);
                if (au !== undefined) {
                    at.member3714(ax - 1 - aw);
                    var ay = Z(ar, k - aw);
                    at.member3713(ay, au.crc, au.version, au.bytes);
                }
            }
            markIndexDirty(ar);
        }
    };
    const aa = function (ap) {
        T.readFile(
            ah(ap),
            function (aq, ar) {
                try {
                    al(ap, ar);
                } catch (at) {
                    T.deleteFile(ah(ap));
                    E(ap);
                }
                z--;
            },
            function (aq) {
                z--;
            }
        );
    };
    const ab = function () {
        R();
        z = 0;
        for (let ap = C.getFirst(); ap !== undefined; ap = C.getNext()) {
            z++;
            aa(ap);
        }
    };
    const N = function (at, av, aq) {
        const au = at.member775();
        if (au === undefined) {
            return 0;
        }
        let ar = av.getSize();
        let ap = 0;
        for (let aw = av.getFirst(); aw !== undefined; aw = av.getNext()) {
            if (T.member3559() >= n || ar <= au || (aq !== undefined && ap >= aq)) {
                break;
            }
            ae.member3232(at, aw.id, av);
            ar -= aw.bytes;
            ap += aw.bytes;
        }
        return ap;
    };
    ae.member773 = function () {
        for (let ap = C.getFirst(); ap !== undefined; ap = C.getNext()) {
            var ar = ap.getID();
            var aq = ai[ar];
            if (aq === undefined) {
                continue;
            }
            if (P(ar) > aq.getGroupCount()) {
                al(ap, aq.serialize());
            }
        }
    };
    const F = ae.member773;
    if (H.member3962 === undefined || H.member3963 === undefined || H.member3964 === undefined) {
        throw new Error('1298 ');
    }
    D = H.member3962;
    an = H.member3963;
    C = H.member3964;
    ae.ready = function () {
        return I && T.ready();
    };
    const G = function () {
        const ap = new ArrayBuffer(1);
        new Uint8Array(ap)[0] = b;
        T.writeFile(o, ap, false);
    };
    const S = function () {
        T.reset(undefined, function (ap) {});
        R();
        G();
    };
    function flushIndexes(): void {
        const pending = [...dirtyIndexes];
        dirtyIndexes.clear();
        flushIndexesAt = Infinity;
        for (const archiveId of pending) {
            const index = ai[archiveId];
            if (!index) continue;
            T.writeFile(ah(C.getByID(archiveId)), index.serialize(), false, undefined, () => {
                // A cache reset or index resize can replace the failed snapshot.
                if (ai[archiveId] === index) markIndexDirty(archiveId);
            });
        }
    }
    ae.service = function () {
        if (I) {
            const ar = Date.now();
            if (ar >= flushIndexesAt) flushIndexes();
            if (ar - y > t) {
                y = ar;
                var au = s;
                for (let at = C.getFirst(); at !== undefined && au > 0; at = C.getNext()) {
                    var aq = ai[at.getID()];
                    if (aq === undefined) {
                        continue;
                    }
                    au -= N(at, aq, au);
                }
                if (T !== undefined) {
                    T.member3558();
                }
            }
            return;
        }
        if (W === a) {
            T = DiskCache(D);
            ak = 0;
            T.readFile(
                o,
                function (av, aw) {
                    if (aw !== null && aw.byteLength > 0) {
                        ak = new Uint8Array(aw)[0];
                    }
                    W = h;
                },
                function (av, aw) {
                    W = h;
                }
            );
            W = e;
        }
        if (W === e) {
            return;
        }
        if (W === h) {
            const ap = false;
            if (ak > b) {
                throw new Error('1299 ' + ak);
            }
            if (ak < 2) {
                S();
                ak = 2;
            }
            if (ap) {
                G();
            }
            W = j;
        }
        if (W === j) {
            ab();
            W = r;
        }
        if (W === r) {
            if (z === 0) {
                F();
                I = true;
            }
        }
    };
    const K = function (ap, aq) {};
    ae.member3228 = function (au, ay, aq, aw, ax) {
        const av = au.getID();
        const at = 16 + aq.byteLength + 8;
        const ap = U(au, ay);
        const ar = new Packet(at);
        ar.p4(ay);
        ar.p4(aq.byteLength);
        ar.p4(aw);
        ar.p4(ax);
        ar.pArrayBuffer(aq, 0, aq.byteLength);
        ar.p4(aw);
        ar.p4(ax);
        T.writeFile(
            U(au, ay),
            ar.getData(),
            au.member784() !== undefined,
            function (az) {
                ad(av, ay, aw, ax, at);
                markIndexDirty(av);
            },
            K
        );
    };
    ae.member3965 = function (ar, at, av) {
        const au = ar.getID();
        const aq = T.getFileStatus(U(ar, at));
        if (aq !== undefined) {
            return Js5CacheStatus.member3961;
        }
        const ap = ag(au, at);
        if (ap === undefined) {
            return Js5CacheStatus.member3960;
        }
        if (ap.crc !== av.getCRC(at) || ap.version !== av.getVersion(at)) {
            ae.member3232(ar, at, av);
            return Js5CacheStatus.member3960;
        }
        return Js5CacheStatus.member3959;
    };
    const B = ae.member3965;
    ae.member3966 = function (at, au, ax, aw, ar) {
        const av = at.getID();
        const aq = function () {
            ac(av, au);
            markIndexDirty(av);
            ar(at, au);
        };
        const ap = function (ay, aA) {
            if (aA === null || aA.byteLength <= 0) {
                aq();
                return;
            }
            const az = new Packet(undefined, aA);
            const aC = {} as Record<string, any>;
            while (az.getPos() < az.getSize()) {
                try {
                    if (!O(at, au, ax, aw, ar, az, aC, ay)) {
                        return;
                    }
                } catch (aB) {
                    ae.member3232(at, au, ax);
                    ar(at, au);
                    return;
                }
                if (at.member784() === undefined) {
                    break;
                }
            }
            aj(at, au, ax, aC);
            aw(at, au, aC);
        };
        if (T.member3562(U(at, au), DiskCache.member3563)) {
            ar(at, au);
            return;
        }
        T.readFile(U(at, au), ap, aq);
    };
    const V = ae.member3966;
    var O = function (az, ar, aB, aI, av, aD, aG, aF) {
        const ap = az.getID();
        const at = aD.g4();
        const ax = aD.g4();
        const aw = aD.g4s();
        const au = aD.g4s();
        const aK = aD.getPos();
        aD.setPos(aK + ax);
        const ay = aD.g4s();
        const aH = aD.g4s();
        if (aw !== ay || au !== aH) {
            ae.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }
        if (aw !== aB.getCRC(at)) {
            ae.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }
        if (au !== aB.getVersion(at)) {
            ae.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }
        let aJ;
        const aq = aD.getPos();
        const aC = new Packet(ax);
        aD.setPos(aK);
        aD.gArrayBuffer(aC.getData(), 0, ax);
        aC.setPos(0);
        aD.setPos(aq);
        aG[at] = {
            crc: aw,
            version: au,
            data: aC.getData().slice(0)
        };
        const aE = ag(ap, at);
        const aA = 16 + ax + 8;
        if (aE === undefined) {
            ad(ap, at, aw, au, aA);
            markIndexDirty(ap);
        } else if (aE.crc !== aw || aE.version !== au || aE.bytes !== aA) {
            ad(ap, at, aw, au, aA);
            markIndexDirty(ap);
        }
        return true;
    };
    var aj = function (aq, ax, aw, ap) {
        if (aq.member784() !== undefined && ap[ax] === undefined) {
            const ar = aq.getID();
            if (ax > u) {
                ac(ar, ax);
            } else {
                const ay = A(aq, ax);
                const au = aq.member784();
                const av = Math.min((ay + 1) * au, aw.getHighestGroupId() + 1);
                for (let at = ay * au; at < av; at++) {
                    if (ap[at] === undefined) {
                        ac(ar, at);
                    }
                }
            }
            markIndexDirty(ar);
        }
    };
    const X = function (ap) {};
    const J = function (ap, aq) {};
    ae.member3232 = function (at, av, ax) {
        const aw = at.getID();
        if (at.member784() === undefined || av > u) {
            ac(aw, av);
        } else {
            const ar = A(at, av);
            const au = at.member784();
            const aq = Math.min((ar + 1) * au, ax.getHighestGroupId() + 1);
            for (let ap = ar * au; ap < aq; ap++) {
                ac(aw, ap);
            }
        }
        markIndexDirty(aw);
        T.deleteFile(U(at, av), X, J);
    };
    const M = ae.member3232;
    ae.member3237 = function () {
        S();
    };
    const L = ae.member3237;
    ae.member9 = function () {
        DiskCache.printStacks();
    };
    ae.resetPool = flushIndexes;
    H = undefined;
    return ae;
}
Js5DiskCache.member3967 = k;
