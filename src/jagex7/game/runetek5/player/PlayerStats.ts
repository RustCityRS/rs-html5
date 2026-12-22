// 858 bootstrap.bbo (module 757)
import { SkillMembership } from './SkillMembership';
export function PlayerStats(b) {
    const d = {} as {
        member10092: () => any;
        member8673: () => number;
        member9735: (h?: any) => void;
        member8674: () => number;
        member9736: (h?: any) => void;
        member9533: (h?: any) => any;
        member9531: (h?: any) => any;
        member9532: (h?: any) => any;
        member9535: (h?: any) => any;
        member9534: (h?: any) => any;
    };
    let a;
    let c = null;
    d.member10092 = function () {
        return c;
    };
    let g = 0;
    d.member8673 = function () {
        return g;
    };
    d.member9735 = function (h) {
        g = h;
    };
    let e = 0;
    d.member8674 = function () {
        return e;
    };
    d.member9736 = function (h) {
        e = h;
    };
    if (b.client !== undefined && b.member10272 !== undefined) {
        a = b.client;
        c = new Array(b.member10272);
    } else {
        throw new Error('1189 ');
    }
    d.member9533 = function (h) {
        return c[h].member2975(a.getServerDetails().isMapMembers() ? SkillMembership.member2971 : SkillMembership.member2970);
    };
    d.member9531 = function (h) {
        return c[h].member2978();
    };
    d.member9532 = function (h) {
        return c[h].member2977(a.getServerDetails().isMapMembers() ? SkillMembership.member2971 : SkillMembership.member2970);
    };
    d.member9535 = function (h) {
        return c[h].member2974();
    };
    d.member9534 = function (h) {
        return c[h].member2980();
    };
    b = undefined;
    return d;
}
