// 858 bootstrap.ka (module 780)
export function CursorType(j) {
    const d = {} as { getGraphic$1: () => number; getHotspotX: () => number; getHotspotY: () => number; decode: typeof b };
    let c;
    let g = -1;
    if (j.myID !== undefined && j.myList !== undefined) {
        g = j.myID;
        c = j.myList;
    } else {
        throw new Error('911 ');
    }
    let e = 0;
    d.getGraphic$1 = function () {
        return e;
    };
    let i = 0;
    d.getHotspotX = function () {
        return i;
    };
    let h = 0;
    d.getHotspotY = function () {
        return h;
    };
    const b = function (packet) {
        while (true) {
            const k = packet.g1();
            if (k === undefined) {
                throw new Error('912 ');
                break;
            }
            if (k === 0) {
                break;
            }
            a(packet, k);
        }
    };
    d.decode = b;
    var a = function (packet, k) {
        if (k === 1) {
            e = packet.gSmart2or4null();
        } else if (k === 2) {
            i = packet.g1();
            h = packet.g1();
        }
    };
    j = undefined;
    return d;
}
