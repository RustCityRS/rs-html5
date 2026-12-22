// 858 bootstrap.brn (module 227)
export function UID(c) {
    const UID = {} as {
        UID192_LENGTH: number;
        getUID$0: () => any;
        setUID: (i?: any) => void;
        pushUID: (i?: any) => void;
        initUID: (i?: any) => void;
    };
    UID.UID192_LENGTH = 24;
    let b = '';
    if (c !== undefined) {
        b = c;
    }
    let d = undefined;
    UID.getUID$0 = function () {
        return d;
    };
    UID.setUID = function (packet) {
        if (d === undefined) {
            d = new Array(UID.UID192_LENGTH);
        }
        for (let h = 0; h < UID.UID192_LENGTH; h++) {
            d[h] = packet.g1();
        }
        localStorage[b + 'uid'] = byteToStr(d);
    };
    UID.pushUID = function (packet) {
        if (d === undefined) {
            return;
        }
        if (d.length !== UID.UID192_LENGTH) {
            throw new Error('1185 ');
        }
        for (let h = 0; h < UID.UID192_LENGTH; h++) {
            packet.p1(d[h]);
        }
    };
    UID.initUID = function (i) {
        if (d === undefined) {
            d = new Array(UID.UID192_LENGTH);
        }
        if (localStorage[b + 'uid'] !== undefined) {
            strToByte(localStorage[b + 'uid']);
        } else {
            for (let h = 0; h < UID.UID192_LENGTH; h++) {
                d[h] = 255;
            }
        }
        localStorage[b + 'uid'] = byteToStr(d);
    };
    var byteToStr = function (j) {
        let i = '';
        for (let h = 0; h < j.length; h++) {
            i = i.concat(String.fromCharCode(j[h]));
        }
        return i;
    };
    var strToByte = function (i) {
        if (d === undefined) {
            d = new Array(UID.UID192_LENGTH);
        }
        for (let h = 0; h < Math.min(UID.UID192_LENGTH, i.length); h++) {
            d[h] = i.charCodeAt(h);
        }
    };
    return UID;
}
