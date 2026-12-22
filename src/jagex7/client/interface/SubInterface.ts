// 858 bootstrap.blk (module 547)
export function SubInterface(b) {
    const d = {} as {
        member3224: () => boolean;
        member8681: (i?: any) => void;
        getInterfaceID: () => any;
        getCombinedID: () => any;
        member8682: (i?: any) => void;
        member8683: () => any;
        member8684: () => any;
        member8685: () => void;
    };
    let a = false;
    d.member3224 = function () {
        return a;
    };
    d.member8681 = function (i) {
        a = i;
    };
    let e;
    d.getInterfaceID = function () {
        return e;
    };
    let h;
    d.getCombinedID = function () {
        return h;
    };
    d.member8682 = function (i) {
        h = i;
    };
    let g;
    d.member8683 = function () {
        return g;
    };
    let c;
    d.member8684 = function () {
        return c;
    };
    d.member8685 = function () {};
    if (b.itf !== undefined && b.layer$1 !== undefined && b.kind !== undefined && b.member8688 != undefined) {
        e = b.itf;
        h = b.layer$1;
        g = b.kind;
        c = b.member8688;
    } else {
        throw new Error('1280 ');
    }
    b = undefined;
    return d;
}
