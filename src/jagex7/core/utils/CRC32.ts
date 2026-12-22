// 858 h.gjh, bootstrap.ve (module 223)
export class CRC32 {
    static crc32(packet, n, j) {
        let k = 4294967295;
        packet.setPos(n);
        for (let i = 0; i < j; i++) {
            k = (k >>> 8) ^ CRC32_TABLE[(k ^ packet.g1()) & 255];
        }
        k ^= 4294967295;
        return k;
    }
}
var CRC32_TABLE = new Array(256);
const CRC32_POLYNOMIAL = 3988292384;
let e = 0,
    a = 0,
    c = 0;
for (a = 0; a < 256; a++) {
    e = a;
    for (c = 0; c < 8; c++) {
        if ((e & 1) === 1) {
            e = (e >>> 1) ^ CRC32_POLYNOMIAL;
        } else {
            e >>>= 1;
        }
    }
    CRC32_TABLE[a] = e;
}
const h = CRC32.crc32;
