// 858 bootstrap.bmx (module 242)
import { PlayerSkillXPTable } from './PlayerSkillXPTable';
import { PlayerSkill } from './PlayerSkill';
export function SkillDefaults(b) {
    const r = {} as { member2968: (n?: any) => any; member2969: () => any };
    let u = null;
    r.member2968 = function (n) {
        return u[n];
    };
    r.member2969 = function () {
        return u.length;
    };
    let s = null;
    if (b.data !== undefined) {
        const packet = b.data;
        while (true) {
            const i = packet.g1();
            if (i === 0) {
                break;
            } else if (i === 1) {
                const c = packet.g1();
                u = new Array(c);
                for (let x = 0; x < c; x++) {
                    const o = packet.g1();
                    const k = packet.g2();
                    const a = packet.g1();
                    let g = 0;
                    var e: any = PlayerSkillXPTable.member925;
                    let d = 1;
                    const j = (a & 1) !== 0;
                    if ((a & 2) !== 0) {
                        g = packet.g1();
                    }
                    if ((a & 4) !== 0) {
                        e = s[packet.g1()];
                    }
                    if ((a & 8) !== 0) {
                        d = packet.g1s();
                    }
                    const h = packet.g1() === 1;
                    u[o] = PlayerSkill({
                        id: o,
                        member2958: k,
                        member2955: j,
                        getActive: h,
                        member2960: g,
                        member2961: e,
                        member2962: d
                    });
                }
            } else if (i === 2) {
                s = new Array(packet.g1());
                let v = packet.g1();
                while (v !== 255) {
                    var e: any = new Array(packet.g2());
                    for (let q = 0; q < e.length; q++) {
                        e[q] = packet.g4();
                    }
                    s[v] = PlayerSkillXPTable({
                        member2961: e
                    });
                    v = packet.g1();
                }
            } else {
                throw new Error('1019 ' + i);
            }
        }
    } else {
        throw new Error('1020 ');
    }
    b = undefined;
    return r;
}
