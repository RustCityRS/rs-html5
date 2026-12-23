// 858 bootstrap.tq (module 271)
import { Packet } from '../../bytepacking/Packet';

export class ComAppOptions {
    static readonly VERSION = 34;
    static readonly PACKET_CAPACITY = 44;

    readonly diskCacheSize: { getValue(): number };

    constructor() {
        this.diskCacheSize = {
            getValue() {
                return 4;
            }
        };
    }

    encode$0() {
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
    }
}
