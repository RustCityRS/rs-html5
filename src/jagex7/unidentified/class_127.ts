import { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.jq.a
// 783 obf: bootstrap.jq
export class class_127 {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;

    // 783 obf: bootstrap.jq.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1781 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = new Packet(this.#field_1);
    }

    // 783 obf: bootstrap.jq._vgt
    method_1762(): number {
        if (this.#field_4 === this.#field_3) {
            return 0;
        } else if (this.#field_4 > this.#field_3) {
            return this.#field_4 - this.#field_3;
        } else {
            return this.#field_1 - this.#field_3 + this.#field_4;
        }
    }

    // 783 obf: bootstrap.jq._vot
    method_1763(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1782 ' + arg1);
        }
        if (this.#field_4 >= this.#field_3) {
            if (arg1 > this.#field_1 - (this.#field_4 - this.#field_3)) {
                throw new Error('1783 ');
            }
            if (this.#field_4 + arg1 > this.#field_1) {
                this.#field_2.method_467(arg0, 0, this.#field_1 - this.#field_4);
                this.#field_2.setPos(0);
                this.#field_2.method_467(arg0, this.#field_1 - this.#field_4, arg1 - (this.#field_1 - this.#field_4));
                this.#field_4 = arg1 - (this.#field_1 - this.#field_4);
            } else {
                this.#field_2.method_467(arg0, 0, arg1);
                this.#field_4 += arg1;
            }
        } else {
            if (arg1 > this.#field_3 - this.#field_4 - 1) {
                throw new Error('1784 ');
            }
            this.#field_2.method_467(arg0, 0, arg1);
            this.#field_4 += arg1;
        }
    }

    // 783 obf: bootstrap.jq.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.method_1762() < arg1) {
            throw new Error('1785 ');
        }
        if (this.#field_3 > this.#field_4) {
            if (this.#field_3 + arg1 > this.#field_1) {
                arg0.method_467(this.#field_2.getData(), this.#field_3, this.#field_1 - this.#field_3);
                arg0.method_467(this.#field_2.getData(), 0, arg1 - (this.#field_1 - this.#field_3));
                this.#field_3 = arg1 - (this.#field_1 - this.#field_3);
            } else {
                arg0.method_467(this.#field_2.getData(), this.#field_3, arg1);
                this.#field_3 += arg1;
            }
        } else {
            arg0.method_467(this.#field_2.getData(), this.#field_3, arg1);
            this.#field_3 += arg1;
        }
    }

    // 783 obf: bootstrap.jq._bki
    method_388(): void {
        this.#field_3 = this.#field_4 = 0;
        this.#field_2.setPos(0);
    }
}
