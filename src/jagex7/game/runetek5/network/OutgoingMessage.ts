// 858 bootstrap.bdd (module 405)
import { Packet, type PacketCipher } from '../../../bytepacking/Packet';

export class OutgoingMessage {
    packet: Packet;
    recycle: () => void;

    private length: number;

    member4751(): number {
        return this.length;
    }

    member4752(length: number): void {
        this.length = length;
    }

    setup(opcode: number, size: number, cipher?: PacketCipher): void {
        const capacity = size === -1 ? 260 : size === -2 ? 10000 : size <= 18 ? 20 : size <= 98 ? 100 : 260;
        this.packet = new Packet(capacity, undefined, cipher);
        this.length = 0;
        if (cipher !== undefined) {
            this.packet.p1enc(opcode);
        } else {
            this.packet.p1(opcode);
        }
    }
}
