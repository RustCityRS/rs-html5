import type { Packet } from '../bytepacking/Packet';
import { ArrayQueue } from '../datastructure/ArrayQueue';

// 855 obf: i.bea.a
// 855 obf: i.bea
export class class_13 {
    #field_1;
    #field_2 = 0;
    #field_3 = 0;

    // 855 obf: i.bea.<init>
    constructor() {
        this.#field_1 = new ArrayQueue(false);
    }

    // 855 obf: i.bea._bej
    method_7401(): number {
        return this.#field_3;
    }

    // 855 obf: i.bea._bek
    method_7402(arg0: ArrayBuffer): void {
        this.#field_1.method_7397(arg0);
        this.#field_3 += arg0.byteLength;
    }

    // 855 obf: i.bea.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_3 < arg1) {
            throw new Error('813 ');
        }
        let var1_2 = arg1;
        while (var1_2 > 0) {
            const var2_2 = this.#field_1.method_7399();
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
                this.#field_1.method_7398();
                this.#field_2 = 0;
            }
        }
        this.#field_3 -= arg1;
    }

    // 855 obf: i.bea._bel
    method_7396(): void {
        this.#field_1 = new ArrayQueue(false);
        this.#field_2 = 0;
        this.#field_3 = 0;
    }
}
