import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.yh
export class class_124 {
    #field_1: unknown;

    // 855 obf: bootstrap.yh.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('976 ');
        }

        this.#field_1 = arg0.method_661();
    }

    // 855 obf: bootstrap.yh._ffa
    getDisplayName(): unknown {
        return this.#field_1;
    }

    // 855 obf: bootstrap.yh._ffb
    method_2987(arg0: unknown): void {
        this.#field_1 = arg0;
    }
}
