// 858 bootstrap.blx (module 776)
export function SkyBoxType(n) {
    const e = {} as { member3202: () => any; decode: (q?: any) => void };
    let d;
    let i = -1;
    if (n.myID !== undefined && n.myList !== undefined) {
        i = n.myID;
        d = n.myList;
    } else {
        throw new Error('1147 ');
    }
    let h = -1;
    let k = null;
    let m = -1;
    let g = 0;
    let c;
    let j = undefined;
    e.member3202 = function () {
        return j;
    };
    e.decode = function (packet) {
        while (true) {
            const o = packet.g1();
            if (o === undefined) {
                throw new Error('1148 ');
                break;
            }
            if (o === 0) {
                break;
            }
            b(packet, o);
        }
    };
    var b = function (packet, q) {
        if (q === 1) {
            h = packet.g2();
        } else if (q === 2) {
            k = new Array(packet.g1());
            for (let o = 0; o < k.length; o++) {
                k[o] = packet.g2();
            }
        } else if (q === 3) {
            m = packet.g1();
        } else if (q === 4) {
            g = packet.g1();
        } else if (q === 5) {
            c = packet.gSmart2or4null();
        } else if (q === 6) {
            j = packet.gSmart2or4null();
        }
    };
    n = undefined;
    return e;
}
