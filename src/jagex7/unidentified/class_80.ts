import { Packet } from '../bytepacking/Packet';

// 780 obf: bootstrap.btj.a
// 780 obf: bootstrap.btj
export class class_80 {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;

    // 780 obf: bootstrap.btj.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1496 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = new Packet(this.#field_1);
    }

    // 780 obf: bootstrap.btj._vfn
    method_2913(): number {
        if (this.#field_4 === this.#field_3) {
            return 0;
        } else if (this.#field_4 > this.#field_3) {
            return this.#field_4 - this.#field_3;
        } else {
            return this.#field_1 - this.#field_3 + this.#field_4;
        }
    }

    // 780 obf: bootstrap.btj._vnh
    method_2914(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1497 ' + arg1);
        }
        if (this.#field_4 >= this.#field_3) {
            if (arg1 > this.#field_1 - (this.#field_4 - this.#field_3)) {
                throw new Error('1498 ');
            }
            if (this.#field_4 + arg1 > this.#field_1) {
                this.#field_2.method_299(arg0, 0, this.#field_1 - this.#field_4);
                this.#field_2.setPos(0);
                this.#field_2.method_299(arg0, this.#field_1 - this.#field_4, arg1 - (this.#field_1 - this.#field_4));
                this.#field_4 = arg1 - (this.#field_1 - this.#field_4);
            } else {
                this.#field_2.method_299(arg0, 0, arg1);
                this.#field_4 += arg1;
            }
        } else {
            if (arg1 > this.#field_3 - this.#field_4 - 1) {
                throw new Error('1499 ');
            }
            this.#field_2.method_299(arg0, 0, arg1);
            this.#field_4 += arg1;
        }
    }

    // 780 obf: bootstrap.btj.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.method_2913() < arg1) {
            throw new Error('1500 ');
        }
        if (this.#field_3 > this.#field_4) {
            if (this.#field_3 + arg1 > this.#field_1) {
                arg0.method_299(this.#field_2.getData(), this.#field_3, this.#field_1 - this.#field_3);
                arg0.method_299(this.#field_2.getData(), 0, arg1 - (this.#field_1 - this.#field_3));
                this.#field_3 = arg1 - (this.#field_1 - this.#field_3);
            } else {
                arg0.method_299(this.#field_2.getData(), this.#field_3, arg1);
                this.#field_3 += arg1;
            }
        } else {
            arg0.method_299(this.#field_2.getData(), this.#field_3, arg1);
            this.#field_3 += arg1;
        }
    }

    // 780 obf: bootstrap.btj._bkr
    method_179(): void {
        this.#field_3 = this.#field_4 = 0;
        this.#field_2.setPos(0);
    }
}
