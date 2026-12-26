import type { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.bsn
export class class_66 {
    readonly #field_1: unknown;

    // 783 obf: bootstrap.bsn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1012 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.method_171();
            } else {
                throw new Error('1011 ' + var4);
            }
        }
    }

    // 783 obf: bootstrap.bsn._dxf
    method_2581(): unknown {
        return this.#field_1;
    }
}
