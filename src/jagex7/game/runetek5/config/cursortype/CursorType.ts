import type { Packet } from '../../../../bytepacking/Packet';

// 831 obf: bootstrap.bml
export class CursorType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 831 obf: bootstrap.bml.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('52 ');
        }
    }

    // 831 obf: bootstrap.bml._cso
    getSpriteId(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bml._csp
    getHotspotX(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bml._csr
    getHotspotY(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bml.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('53 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_8021(arg0, var1);
        }
    }

    #method_8021(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
            this.#field_5 = arg0.g1();
        }
    }
}
