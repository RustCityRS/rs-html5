// 858 bootstrap.zh (module 764)
export function AudioDefaults(a) {
    const d = {} as { member10299: () => number };
    let b = -1;
    d.member10299 = function () {
        return b;
    };
    if (a.data !== undefined) {
        const packet = a.data;
        while (true) {
            const c = packet.g1();
            if (c === 0) {
                break;
            } else if (c === 1) {
                b = packet.g2();
            } else {
                throw new Error('1715 ' + c);
            }
        }
    } else {
        throw new Error('1716 ');
    }
    a = undefined;
    return d;
}
