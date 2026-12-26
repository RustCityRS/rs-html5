import { Packet } from '../bytepacking/Packet';

// 789 obf: bootstrap.bdd.a
// 789 obf: bootstrap.bdd
export class class_17 {
    readonly #field_1: number;
    readonly #field_2: Packet;
    #field_3 = 0;
    #field_4 = 0;

    // 789 obf: bootstrap.bdd.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.size
        size: number;
    }) {
        if (arg0.size === undefined) {
            throw new Error('1322 ');
        }
        this.#field_1 = arg0.size;
        this.#field_2 = new Packet(this.#field_1);
    }

    // 789 obf: bootstrap.bdd._vuj
    method_2079(): number {
        if (this.#field_4 === this.#field_3) {
            return 0;
        } else if (this.#field_4 > this.#field_3) {
            return this.#field_4 - this.#field_3;
        } else {
            return this.#field_1 - this.#field_3 + this.#field_4;
        }
    }

    // 789 obf: bootstrap.bdd._wcc
    method_2080(arg0: ArrayBuffer, arg1: number): void {
        if (arg1 > this.#field_1) {
            throw new Error('1323 ' + arg1);
        }
        if (this.#field_4 >= this.#field_3) {
            if (arg1 > this.#field_1 - (this.#field_4 - this.#field_3)) {
                throw new Error('1324 ');
            }
            if (this.#field_4 + arg1 > this.#field_1) {
                this.#field_2.method_289(arg0, 0, this.#field_1 - this.#field_4);
                this.#field_2.setPos(0);
                this.#field_2.method_289(arg0, this.#field_1 - this.#field_4, arg1 - (this.#field_1 - this.#field_4));
                this.#field_4 = arg1 - (this.#field_1 - this.#field_4);
            } else {
                this.#field_2.method_289(arg0, 0, arg1);
                this.#field_4 += arg1;
            }
        } else {
            if (arg1 > this.#field_3 - this.#field_4 - 1) {
                throw new Error('1325 ');
            }
            this.#field_2.method_289(arg0, 0, arg1);
            this.#field_4 += arg1;
        }
    }

    // 789 obf: bootstrap.bdd.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.method_2079() < arg1) {
            throw new Error('1326 ');
        }
        if (this.#field_3 > this.#field_4) {
            if (this.#field_3 + arg1 > this.#field_1) {
                arg0.method_289(this.#field_2.getData(), this.#field_3, this.#field_1 - this.#field_3);
                arg0.method_289(this.#field_2.getData(), 0, arg1 - (this.#field_1 - this.#field_3));
                this.#field_3 = arg1 - (this.#field_1 - this.#field_3);
            } else {
                arg0.method_289(this.#field_2.getData(), this.#field_3, arg1);
                this.#field_3 += arg1;
            }
        } else {
            arg0.method_289(this.#field_2.getData(), this.#field_3, arg1);
            this.#field_3 += arg1;
        }
    }

    // 789 obf: bootstrap.bdd._bkh
    method_444(): void {
        this.#field_3 = this.#field_4 = 0;
        this.#field_2.setPos(0);
    }
}
