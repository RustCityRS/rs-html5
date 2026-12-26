import type { Packet } from '../../../../bytepacking/Packet';
// 831 obf: bootstrap.bbk
export class FloorUnderlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 831 obf: bootstrap.bbk.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('485 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 831 obf: bootstrap.bbk._bdb
    getRGBA(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.bbk._hhw
    method_659(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.bbk._hhx
    method_3704(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bbk._bdo
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_2114: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_2114: this.#field_6
        };
    }

    // 831 obf: bootstrap.bbk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('486 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_8020(arg0, var1);
        }
    }

    #method_8020(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_226();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_226() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
