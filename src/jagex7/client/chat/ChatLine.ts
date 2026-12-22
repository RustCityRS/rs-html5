// 858 bootstrap.qb (module 226)
export function ChatLine(s) {
    if (s === undefined) {
        throw new Error('913 ');
    }
    const ChatLine = {} as {
        getID: () => any;
        member2774: () => any;
        member2775: () => any;
        member2776: () => any;
        getFlags: () => any;
        member2777: () => any;
        member2778: () => any;
        member2779: () => any;
        getClanName: () => any;
        member2781: () => any;
        member2782: () => any;
        member2783: () => any;
        member2784: (t?: any) => void;
    };
    let c;
    ChatLine.getID = function () {
        return c;
    };
    let e;
    ChatLine.member2774 = function () {
        return e;
    };
    let d;
    ChatLine.member2775 = function () {
        return d;
    };
    let q;
    ChatLine.member2776 = function () {
        return q;
    };
    let g;
    ChatLine.getFlags = function () {
        return g;
    };
    let b;
    ChatLine.member2777 = function () {
        return b;
    };
    let r;
    ChatLine.member2778 = function () {
        return r;
    };
    let o;
    ChatLine.member2779 = function () {
        return o;
    };
    let n;
    ChatLine.getClanName = function () {
        return n;
    };
    let m;
    ChatLine.member2781 = function () {
        return m;
    };
    let k;
    ChatLine.member2782 = function () {
        return k;
    };
    let j;
    ChatLine.member2783 = function () {
        return j;
    };
    ChatLine.member2784 = function (t) {
        c = t.id;
        e = t.member2785;
        d = t.member2786;
        q = t.type;
        g = t.flags;
        b = t.member2787;
        r = t.member2788;
        o = t.member2789;
        n = t.member2790;
        m = t.member2791;
        k = t.member2792;
        j = t.member2793;
    };
    const h = ChatLine.member2784;
    h(s);
    s = undefined;
    return ChatLine;
}
