import type { Packet } from '../../../../bytepacking/Packet';

// 854 obf: bootstrap.bvq
export class CursorType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 854 obf: bootstrap.bvq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1047 ');
        }
    }

    // 854 obf: bootstrap.bvq._cry
    getSpriteId(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bvq._csa
    getHotspotX(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bvq._csc
    getHotspotY(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bvq.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1048 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_8001(arg0, var1);
        }
    }

    #method_8001(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
            this.#field_5 = arg0.g1();
        }
    }
}
