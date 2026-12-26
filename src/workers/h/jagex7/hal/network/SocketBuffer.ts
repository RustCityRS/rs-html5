import { Packet } from '../../bytepacking/Packet';

// 783 obf: h.bsv.a
// 783 obf: h.bsv
export class SocketBuffer {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;

    // 783 obf: h.bsv.<init>
    constructor(arg0: {
        // 783 obf: h.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1640 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = Packet(this.#field_1);
    }

    // 783 obf: h.bsv._wkt
    method_7199(): number {
        if (this.#field_4 === this.#field_3) {
            return 0;
        } else if (this.#field_4 > this.#field_3) {
            return this.#field_4 - this.#field_3;
        } else {
            return this.#field_1 - this.#field_3 + this.#field_4;
        }
    }

    // 783 obf: h.bsv._wsr
    method_7211(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1641 ' + arg1);
        }
        if (this.#field_4 >= this.#field_3) {
            if (arg1 > this.#field_1 - (this.#field_4 - this.#field_3)) {
                throw new Error('1642 ');
            }
            if (this.#field_4 + arg1 > this.#field_1) {
                this.#field_2.pArrayBuffer(arg0, 0, this.#field_1 - this.#field_4);
                this.#field_2.setPos(0);
                this.#field_2.pArrayBuffer(arg0, this.#field_1 - this.#field_4, arg1 - (this.#field_1 - this.#field_4));
                this.#field_4 = arg1 - (this.#field_1 - this.#field_4);
            } else {
                this.#field_2.pArrayBuffer(arg0, 0, arg1);
                this.#field_4 += arg1;
            }
        } else {
            if (arg1 > this.#field_3 - this.#field_4 - 1) {
                throw new Error('1643 ');
            }
            this.#field_2.pArrayBuffer(arg0, 0, arg1);
            this.#field_4 += arg1;
        }
    }

    // 783 obf: h.bsv.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.method_7199() < arg1) {
            throw new Error('1644 ');
        }
        if (this.#field_3 > this.#field_4) {
            if (this.#field_3 + arg1 > this.#field_1) {
                arg0.pArrayBuffer(this.#field_2.getData(), this.#field_3, this.#field_1 - this.#field_3);
                arg0.pArrayBuffer(this.#field_2.getData(), 0, arg1 - (this.#field_1 - this.#field_3));
                this.#field_3 = arg1 - (this.#field_1 - this.#field_3);
            } else {
                arg0.pArrayBuffer(this.#field_2.getData(), this.#field_3, arg1);
                this.#field_3 += arg1;
            }
        } else {
            arg0.pArrayBuffer(this.#field_2.getData(), this.#field_3, arg1);
            this.#field_3 += arg1;
        }
    }

    // 783 obf: h.bsv._bkr
    method_7172(): void {
        this.#field_3 = this.#field_4 = 0;
        this.#field_2.setPos(0);
    }
}
