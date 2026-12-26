import { Packet } from '../bytepacking/Packet';

// 831 obf: h.bi.a
// 831 obf: h.bi
export class class_24 {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 831 obf: h.bi.<init>
    constructor(arg0: {
        // 831 obf: h.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('903 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = Packet(this.#field_1);
    }

    // 831 obf: h.bi._bfk
    method_7392(): number {
        return this.#field_5;
    }

    // 831 obf: h.bi._bfl
    method_7393(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('904 ' + arg1);
        }
        if (this.#field_1 - this.#field_5 < arg1) {
            throw new Error('905 ');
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

    // 831 obf: h.bi.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_5 < arg1) {
            throw new Error('906 ');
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

    // 831 obf: h.bi._bfn
    method_7385(): void {
        this.#field_3 = this.#field_4 = this.#field_5 = 0;
        this.#field_2.setPos(0);
    }
}
