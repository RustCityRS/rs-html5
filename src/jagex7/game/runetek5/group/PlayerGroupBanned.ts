// 858 bootstrap.uh (module 505)
import type { Packet } from '../../../bytepacking/Packet';

export class PlayerGroupBanned {
    private a: string;

    constructor(packet: Packet) {
        this.d(packet);
    }

    getDisplayName() {
        return this.a;
    }

    setDisplayName(e: string) {
        this.a = e;
    }

    private d(packet: Packet) {
        this.a = packet.gjstr();
    }
}
