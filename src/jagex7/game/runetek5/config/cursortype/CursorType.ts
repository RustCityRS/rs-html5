import type { Packet } from '../../../../bytepacking/Packet';

// 822 obf: bootstrap.bli
export class CursorType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 822 obf: bootstrap.bli.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('789 ');
        }
    }

    // 822 obf: bootstrap.bli._crs
    getSpriteId(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bli._crt
    getHotspotX(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bli._cru
    getHotspotY(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bli.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('790 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7948(arg0, var1);
        }
    }

    #method_7948(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
            this.#field_5 = arg0.g1();
        }
    }
}
