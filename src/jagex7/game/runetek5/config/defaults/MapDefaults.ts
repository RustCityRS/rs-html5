import type { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.bma
export class MapDefaults {
    readonly #field_1: number | undefined;

    // 858 obf: bootstrap.bma.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('982 ');
        }
        const var3 = arg0.data;
        while (true) {
            const var4 = var3.g1();
            if (var4 === 0) {
                break;
            } else if (var4 === 1) {
                this.#field_1 = var3.g2();
            } else if (var4 === 10) {
                var3.g2();
            } else {
                throw new Error('981 ' + var4);
            }
        }
    }

    // 858 obf: bootstrap.bma._ecu
    method_1458(): number | undefined {
        return this.#field_1;
    }
}
