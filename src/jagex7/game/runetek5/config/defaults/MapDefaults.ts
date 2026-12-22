// 858 bootstrap.bma (module 416)
export function MapDefaults(a) {
    const d = {} as { member6109: () => any };
    let c = undefined;
    d.member6109 = function () {
        return c;
    };
    if (a.data !== undefined) {
        const packet = a.data;
        while (true) {
            const b = packet.g1();
            if (b === 0) {
                break;
            } else if (b === 1) {
                c = packet.g2();
            } else if (b === 10) {
                packet.g2();
            } else {
                throw new Error('981 ' + b);
            }
        }
    } else {
        throw new Error('982 ');
    }
    a = undefined;
    return d;
}
