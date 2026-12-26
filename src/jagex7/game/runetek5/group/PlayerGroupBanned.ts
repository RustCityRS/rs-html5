import type { Packet } from '../../../bytepacking/Packet';

// 858 obf: bootstrap.uh
export class PlayerGroupBanned {
    #field_1: string;

    // 858 obf: bootstrap.uh.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1049 ');
        }

        this.#field_1 = arg0.gjstr();
    }

    // 858 obf: bootstrap.uh._fey
    getDisplayName(): string {
        return this.#field_1;
    }

    // 858 obf: bootstrap.uh._fez
    method_649(arg0: string): void {
        this.#field_1 = arg0;
    }
}
