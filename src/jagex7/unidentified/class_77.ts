import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.cbc
export class class_77 {
    #field_1: unknown;

    // 831 obf: bootstrap.cbc.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('185 ');
        }

        this.#field_1 = arg0.method_241();
    }

    // 831 obf: bootstrap.cbc._fiv
    getDisplayName(): unknown {
        return this.#field_1;
    }

    // 831 obf: bootstrap.cbc._fiw
    method_1741(arg0: unknown): void {
        this.#field_1 = arg0;
    }
}
