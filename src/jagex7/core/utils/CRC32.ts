// 858 h.gjh, bootstrap.ve (module 223)
import type { Packet } from '../../bytepacking/Packet';

export class CRC32 {
    static crc32(packet: Packet, n: number, j: number) {
        let k = 4294967295;
        packet.setPos(n);
        for (let i = 0; i < j; i++) {
            k = (k >>> 8) ^ CRC32_TABLE[(k ^ packet.g1()) & 255];
        }
        k ^= 4294967295;
        return k;
    }
}
const CRC32_TABLE = new Array<number>(256);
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
