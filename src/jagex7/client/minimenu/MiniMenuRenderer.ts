// 858 bootstrap.byx (module 658)
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenuEntry } from './MiniMenuEntry';
import type { MiniMenuGroup } from './MiniMenuGroup';
export function MiniMenuRenderer(k) {
    if (k === undefined || k === null) {
        throw new Error('880 ');
    }
    const q = {} as {
        getDamageFont: () => number;
        member9441: (x?: any) => void;
        member3569: () => any;
        member9671: () => number;
        member9672: () => number;
        member9673: (x?: any) => void;
        member9674: () => number;
        member9675: (x?: any) => void;
        member9676: () => number;
        member9677: (x?: any) => void;
        member9678: () => number;
        member9679: (x?: any) => void;
        member9680: () => number;
        member9681: (_arg0?: unknown) => void;
        member3610: () => any;
        member9682: (O?: any, K?: any, I?: any, D?: any, N?: any, E?: any, L?: any, J?: any, G?: any) => void;
        member9689: (
            x: number,
            y: number,
            width: number,
            height: number,
            entries: ReturnType<typeof MiniMenuEntry>[],
            count: number,
            grouped: boolean,
            subX?: number,
            subY?: number,
            subWidth?: number,
            subHeight?: number,
            subGroup?: MiniMenuGroup,
            groups?: LinkedList,
            groupCount?: number
        ) => void;
        member9690: (I?: any, F?: any, D?: any, z?: any, H?: any, A?: any, B?: any, E?: any, C?: any) => void;
        member9686: (C?: any, y?: any, A?: any, z?: any, B?: any) => void;
    };
    const t = k;
    const n = t.rt7Core.member3611;
    const i = t.miniMenu;
    const c = 31;
    const g = 31;
    let groupId = -1;
    q.getDamageFont = function () {
        return groupId;
    };
    q.member9441 = function (x) {
        groupId = x;
    };
    let j = null;
    q.member3569 = function () {
        return j.member3569();
    };
    let e = 0;
    q.member9671 = function () {
        return e;
    };
    let b = 3;
    q.member9672 = function () {
        return b;
    };
    q.member9673 = function (x) {
        b = x;
    };
    let r = 13;
    q.member9674 = function () {
        return r;
    };
    q.member9675 = function (x) {
        r = x;
    };
    let d = c;
    q.member9676 = function () {
        return d;
    };
    q.member9677 = function (x) {
        d = x;
    };
    let o = 22;
    q.member9678 = function () {
        return o;
    };
    q.member9679 = function (x) {
        o = x;
    };
    q.member9680 = function () {
        return c;
    };
    q.member9681 = function () {
        const x = j.member3569();
        e = x.member3570() + x.member3574();
    };
    const u = q.member9681;
    q.member3610 = function () {
        if (j === null) {
            if (groupId === -1) {
                groupId = HardCodedSprites.member5998.member5990.groupId;
                if (groupId === -1) {
                    return null;
                }
            }
            j = t.fontProvider.member3610(groupId);
            if (j === null) {
                return null;
            }
            u();
        }
        return j;
    };
    const s = q.member3610;
    const h = function (B, F, D, A, E, C) {
        n.member3767(B, F, D, A, E, (E & 255) === 255);
        const z = (C & 255) === 255;
        n.member3767(B + 1, F + 1, D - 2, 16, C, z);
        n.member3771(B + 1, F + 18, D - 2, A - 19, 1, C, z);
    };
    q.member9682 = function (O, K, I, D, N, E, L, J, G) {
        if (O.x > K && O.x < K + D && O.y > E - b && O.y < E + r && L.member9683()) {
            J = G;
        }
        const C = L.member9684();
        let M = i.member9685(L);
        q.member9686(M, K + 3, E, j, J);
        if (C !== null) {
            M += ' ';
            for (let F = 0; F < C.length; F++) {
                const B = i.member9687(C[F]);
                if (B === null) {
                    continue;
                }
                var A = B.member3577.member1539();
                var z = A.member1285(B.member3577.member1494());
                n.member3594(
                    K + 5 + FontRenderer.member3580(M, j) + B.member1295.left,
                    E,
                    B.width,
                    B.height,
                    4294967295,
                    z.member493,
                    z.member494,
                    z.member495,
                    z.member496,
                    A.member1277(),
                    false
                );
                K += B.member1295.left + B.width + B.member1295.right + 3 + FontRenderer.member3580(' ', j);
            }
        }
        if (L.member9688()) {
            const H = HardCodedSprites.member6013(HardCodedSprites.member5998.otherLevel);
            if (H === null || H.length === 0) {
                return;
            }
            var A = H[0].member3577.member1539();
            var z = A.member1285(H[0].member3577.member1494());
            n.member3594(
                K + 5 + FontRenderer.member3580(M, j),
                E - j.member3569().member3570(),
                z.member1292,
                z.member1293,
                4294967295,
                z.member493,
                z.member494,
                z.member495,
                z.member496,
                A.member1277(),
                false
            );
        }
    };
    const m = q.member9682;
    q.member9689 = function (F, D, E, z, C, G, x) {
        s();
        if (j === null) {
            return;
        }
        const B = 1565804543;
        h(F, D, E, z, B, 255);
        FontRenderer.member3572(i.member6829, F + 3, D + 2, j, undefined, TextAlignment.member3565, B);
        const H = Mouse.member3529();
        if (!x) {
            let y = D + q.member9680() - j.member3569().member3570() + 2;
            for (let A = 0; A < G; A++) {
                m(Mouse.member3529(), F, D, E, z, y, C[A], 4294967295, 4294902015);
                y += q.member9671();
            }
        }
    };
    q.member9690 = function (I, F, D, z, H, A, B, E, C) {
        if (I.x > F && I.x < F + z && I.y > A - b && I.y < A + r) {
            E = C;
        }
        const G = B.member9691() + '<col=ffffff>  >';
        q.member9686(G, F + 3, A, j, E);
    };
    q.member9686 = function (C, y, A, z, B) {
        FontRenderer.member3572(C, y, A, z, undefined, TextAlignment.member3565, B, 255);
    };
    return q;
}
