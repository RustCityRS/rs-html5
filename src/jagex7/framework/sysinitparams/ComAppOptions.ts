// 858 bootstrap.tq (module 271)
import { Packet } from '../../bytepacking/Packet';
export function ComAppOptions() {
    const b = {} as { diskCacheSize: any; encode$0: () => any };
    b.diskCacheSize = {
        getValue: function () {
            return 4;
        }
    };
    b.encode$0 = function () {
        const packet = new Packet(ComAppOptions.PACKET_CAPACITY);
        packet.p1(ComAppOptions.VERSION);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        packet.p1(0);
        return packet;
    };
    return b;
}
ComAppOptions.VERSION = 34;
ComAppOptions.PACKET_CAPACITY = 44;
