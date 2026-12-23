// 858 f.dkp, g.fqw, bootstrap.gu (module 176)
import type { Packet } from '../../bytepacking/Packet';

const j = 0;
const b = 1;
const n = 0;
const e = 1;

export class ParticleEffectorRaw {
    readonly member1947: number[] = new Array(3);

    member1946?: number;
    member1740?: number;
    member1948?: number;
    member1949?: number;
    type?: number;
    member1950: number;
    member1951: number;
    member1952: boolean = false;

    constructor(packet: Packet) {
        this.member1950 = j;
        this.member1951 = n;
        this.decode(packet);
    }

    member1953() {
        return this.member1947;
    }

    member1954() {
        return this.member1950;
    }

    private decode(packet: Packet) {
        while (true) {
            const opcode = packet.g1();
            if (opcode === 0) {
                break;
            } else if (opcode === 1) {
                this.member1946 = packet.g2();
            } else if (opcode === 2) {
                this.member1740 = packet.g1();
            } else if (opcode === 3) {
                this.member1947[0] = packet.g4s();
                this.member1947[1] = packet.g4s();
                this.member1947[2] = packet.g4s();
            } else if (opcode === 4) {
                this.member1948 = packet.g1();
                this.member1949 = packet.g4s();
            } else if (opcode === 6) {
                this.type = packet.g1();
            } else if (opcode === 8) {
                this.member1950 = b;
            } else if (opcode === 9) {
                this.member1951 = e;
            } else if (opcode === 10) {
                this.member1952 = true;
            } else {
                throw new Error('872 ' + opcode);
            }
        }
    }
}
