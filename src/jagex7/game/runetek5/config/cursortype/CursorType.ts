import type { Packet } from '../../../../bytepacking/Packet';

// 855 obf: bootstrap.zk
export class CursorType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5 = 0;

    // 855 obf: bootstrap.zk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('838 ');
        }
    }

    // 855 obf: bootstrap.zk._crh
    getSpriteId(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.zk._cri
    getHotspotX(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.zk._crk
    getHotspotY(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.zk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('839 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7985(arg0, var1);
        }
    }

    #method_7985(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
            this.#field_5 = arg0.g1();
        }
    }
}
