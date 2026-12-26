import type { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.byu
export class class_78 {
    #field_1: unknown;

    // 854 obf: bootstrap.byu.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1185 ');
        }

        this.#field_1 = arg0.method_111();
    }

    // 854 obf: bootstrap.byu._ffs
    getDisplayName(): unknown {
        return this.#field_1;
    }

    // 854 obf: bootstrap.byu._fft
    method_2789(arg0: unknown): void {
        this.#field_1 = arg0;
    }
}
