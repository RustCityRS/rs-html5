import type { Packet } from '../bytepacking/Packet';
import { ArrayQueue } from '../datastructure/ArrayQueue';

// 831 obf: h.bms.a
// 831 obf: h.bms
export class class_39 {
    #field_1;
    #field_2 = 0;
    #field_3 = 0;

    // 831 obf: h.bms.<init>
    constructor() {
        this.#field_1 = new ArrayQueue(false);
    }

    // 831 obf: h.bms._bfk
    method_7392(): number {
        return this.#field_3;
    }

    // 831 obf: h.bms._bfl
    method_7393(arg0: ArrayBuffer): void {
        this.#field_1.method_7394(arg0);
        this.#field_3 += arg0.byteLength;
    }

    // 831 obf: h.bms.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_3 < arg1) {
            throw new Error('27 ');
        }
        let var1_2 = arg1;
        while (var1_2 > 0) {
            const var2_2 = this.#field_1.method_7396();
            const var3_2 = (var2_2 as { byteLength: number }).byteLength - this.#field_2;
            if (var1_2 <= var3_2) {
                (arg0.pArrayBuffer as ((arg0: typeof var2_2, arg1: number, arg2: number) => void) & typeof arg0.pArrayBuffer)(
                    var2_2,
                    this.#field_2,
                    var1_2
                );
                this.#field_2 += var1_2;
                var1_2 = 0;
            } else {
                (arg0.pArrayBuffer as ((arg0: typeof var2_2, arg1: number, arg2: number) => void) & typeof arg0.pArrayBuffer)(
                    var2_2,
                    this.#field_2,
                    var3_2
                );
                this.#field_2 += var3_2;
                var1_2 -= var3_2;
            }
            if (this.#field_2 === (var2_2 as { byteLength: number }).byteLength) {
                this.#field_1.method_7395();
                this.#field_2 = 0;
            }
        }
        this.#field_3 -= arg1;
    }

    // 831 obf: h.bms._bfn
    method_7385(): void {
        this.#field_1 = new ArrayQueue(false);
        this.#field_2 = 0;
        this.#field_3 = 0;
    }
}
