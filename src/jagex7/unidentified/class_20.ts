import { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.bhn.a
// 855 obf: bootstrap.bhn
export class class_20 {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 855 obf: bootstrap.bhn.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1711 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = Packet(this.#field_1);
    }

    // 855 obf: bootstrap.bhn._bej
    method_1505(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bhn._bek
    method_1506(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1712 ' + arg1);
        }
        if (this.#field_1 - this.#field_5 < arg1) {
            throw new Error('1713 ');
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

    // 855 obf: bootstrap.bhn.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_5 < arg1) {
            throw new Error('1714 ');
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

    // 855 obf: bootstrap.bhn._bel
    method_380(): void {
        this.#field_3 = this.#field_4 = this.#field_5 = 0;
        this.#field_2.setPos(0);
    }
}
