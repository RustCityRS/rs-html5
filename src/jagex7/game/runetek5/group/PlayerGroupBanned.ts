// 858 bootstrap.uh (module 505)
export function PlayerGroupBanned(c) {
    const b = {} as { getDisplayName: () => any; member2984: (e?: any) => void };
    let a;
    b.getDisplayName = function () {
        return a;
    };
    b.member2984 = function (e) {
        a = e;
    };
    const d = function (packet) {
        a = packet.gjstr();
    };
    if (c !== undefined) {
        d(c);
    } else {
        throw new Error('1049 ');
    }
    return b;
}
