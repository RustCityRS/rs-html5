// 858 bootstrap.qu (module 252)
export function KeyHeldInputEvent(b) {
    const d = {} as Record<string, any>;
    let g;
    if (b.packet !== undefined) {
        const c = b.packet.g1();
        g = new Array(c);
        for (let a = 0; a < c; a++) {
            g[a] = b.packet.g1();
        }
    } else {
        throw new Error('1750 ');
    }
    const e = function (j, h, i) {};
    b = undefined;
    return d;
}
