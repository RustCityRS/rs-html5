import { ArrayQueue } from '../../datastructure/ArrayQueue';

// 858 obf: bootstrap.bmh.a
// 858 obf: bootstrap.bmh
export class SocketReadBuffer {
    #field_1;
    #field_2 = 0;
    #field_3 = 0;

    // 858 obf: bootstrap.bmh.<init>
    constructor() {
        this.#field_1 = new ArrayQueue(false);
    }

    // 858 obf: bootstrap.bmh._bfc
    method_1017(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bmh._bfe
    method_1022(arg0: ArrayBuffer): void {
        this.#field_1.method_975(arg0);
        this.#field_3 += arg0.byteLength;
    }

    // 858 obf: bootstrap.bmh.getData
    getData(
        arg0: {
            // 858 obf: bootstrap._jea
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: number
    ): void {
        if (this.#field_3 < arg1) {
            throw new Error('886 ');
        }
        let var1_2 = arg1;
        while (var1_2 > 0) {
            const var2_2 = this.#field_1.method_977();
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
                this.#field_1.method_976();
                this.#field_2 = 0;
            }
        }
        this.#field_3 -= arg1;
    }

    // 858 obf: bootstrap.bmh._bff
    reset(): void {
        this.#field_1 = new ArrayQueue(false);
        this.#field_2 = 0;
        this.#field_3 = 0;
    }
}
