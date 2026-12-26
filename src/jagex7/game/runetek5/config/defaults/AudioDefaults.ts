import type { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.zh
export class AudioDefaults {
    readonly #field_1: number = -1;

    // 858 obf: bootstrap.zh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1716 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.g2();
            } else {
                throw new Error('1715 ' + var4);
            }
        }
    }

    // 858 obf: bootstrap.zh._vhx
    method_2808(): number {
        return this.#field_1;
    }
}
