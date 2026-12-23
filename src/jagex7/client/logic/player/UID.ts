// 858 bootstrap.brn (module 227)
import type { Packet } from '../../../bytepacking/Packet';

export class UID {
    readonly UID192_LENGTH: number = 24;

    private bytes: number[] | undefined;

    constructor(private readonly prefix: string = '') {}

    getUID$0() {
        return this.bytes;
    }

    setUID(packet: Packet) {
        if (this.bytes === undefined) {
            this.bytes = new Array(this.UID192_LENGTH);
        }
        for (let h = 0; h < this.UID192_LENGTH; h++) {
            this.bytes[h] = packet.g1();
        }
        localStorage[this.prefix + 'uid'] = this.byteToStr(this.bytes);
    }

    pushUID(packet: Packet) {
        if (this.bytes === undefined) {
            return;
        }
        if (this.bytes.length !== this.UID192_LENGTH) {
            throw new Error('1185 ');
        }
        for (let h = 0; h < this.UID192_LENGTH; h++) {
            packet.p1(this.bytes[h]);
        }
    }

    initUID() {
        if (this.bytes === undefined) {
            this.bytes = new Array(this.UID192_LENGTH);
        }
        if (localStorage[this.prefix + 'uid'] !== undefined) {
            this.strToByte(localStorage[this.prefix + 'uid']);
        } else {
            for (let h = 0; h < this.UID192_LENGTH; h++) {
                this.bytes[h] = 255;
            }
        }
        localStorage[this.prefix + 'uid'] = this.byteToStr(this.bytes);
    }

    private byteToStr(j: number[]) {
        let i = '';
        for (let h = 0; h < j.length; h++) {
            i = i.concat(String.fromCharCode(j[h]));
        }
        return i;
    }

    private strToByte(i: string) {
        if (this.bytes === undefined) {
            this.bytes = new Array(this.UID192_LENGTH);
        }
        for (let h = 0; h < Math.min(this.UID192_LENGTH, i.length); h++) {
            this.bytes[h] = i.charCodeAt(h);
        }
    }
}
