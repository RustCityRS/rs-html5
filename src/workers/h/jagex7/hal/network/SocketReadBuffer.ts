import type { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';

// 858 obf: h.gue.a
// 858 obf: h.gue
export class SocketReadBuffer {
    #field_1;
    #field_2 = 0;
    #field_3 = 0;

    // 858 obf: h.gue.<init>
    constructor() {
        this.#field_1 = new ArrayQueue(false);
    }

    // 858 obf: h.gue._bpt
    method_6137(): number {
        return this.#field_3;
    }

    // 858 obf: h.gue._bpv
    method_6138(arg0: ArrayBuffer): void {
        this.#field_1.method_6134(arg0);
        this.#field_3 += arg0.byteLength;
    }

    // 858 obf: h.gue.getData
    getData(arg0: Packet, arg1: number): void {
        if (this.#field_3 < arg1) {
            throw new Error('2998 ');
        }
        let var1_2 = arg1;
        while (var1_2 > 0) {
            const var2_2 = this.#field_1.method_6136();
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
                this.#field_1.method_6135();
                this.#field_2 = 0;
            }
        }
        this.#field_3 -= arg1;
    }

    // 858 obf: h.gue._yh
    reset(): void {
        this.#field_1 = new ArrayQueue(false);
        this.#field_2 = 0;
        this.#field_3 = 0;
    }
}
