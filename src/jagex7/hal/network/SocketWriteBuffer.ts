import { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.byn.a
// 858 obf: bootstrap.byn
export class SocketWriteBuffer {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 858 obf: bootstrap.byn.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1786 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = new Packet(this.#field_1);
    }

    // 858 obf: bootstrap.byn._bfc
    method_1017(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.byn._bfe
    method_1022(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1787 ' + arg1);
        }
        if (this.#field_1 - this.#field_5 < arg1) {
            throw new Error('1788 ');
        }
        if (this.#field_4 >= this.#field_3) {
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
            this.#field_2.pArrayBuffer(arg0, 0, arg1);
            this.#field_4 += arg1;
        }
        this.#field_5 += arg1;
    }

    // 858 obf: bootstrap.byn.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_5 < arg1) {
            throw new Error('1789 ');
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
        this.#field_5 -= arg1;
    }

    // 858 obf: bootstrap.byn._bff
    reset(): void {
        this.#field_3 = this.#field_4 = this.#field_5 = 0;
        this.#field_2.setPos(0);
    }
}
