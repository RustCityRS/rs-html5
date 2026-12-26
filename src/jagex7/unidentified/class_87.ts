import { ArrayQueue } from '../datastructure/ArrayQueue';

// 854 obf: bootstrap.ep.a
// 854 obf: bootstrap.ep
export class class_87 {
    #field_1;
    #field_2 = 0;
    #field_3 = 0;

    // 854 obf: bootstrap.ep.<init>
    constructor() {
        this.#field_1 = new ArrayQueue(false);
    }

    // 854 obf: bootstrap.ep._beo
    method_1072(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.ep._bep
    method_1073(arg0: ArrayBuffer): void {
        this.#field_1.method_1069(arg0);
        this.#field_3 += arg0.byteLength;
    }

    // 854 obf: bootstrap.ep.getData
    getData(
        arg0: {
            // 854 obf: bootstrap._jeb
            pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
        },
        arg1: number
    ): void {
        if (this.#field_3 < arg1) {
            throw new Error('1022 ');
        }
        let var1_2 = arg1;
        while (var1_2 > 0) {
            const var2_2 = this.#field_1.method_1071();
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
                this.#field_1.method_1070();
                this.#field_2 = 0;
            }
        }
        this.#field_3 -= arg1;
    }

    // 854 obf: bootstrap.ep._beq
    method_64(): void {
        this.#field_1 = new ArrayQueue(false);
        this.#field_2 = 0;
        this.#field_3 = 0;
    }
}
