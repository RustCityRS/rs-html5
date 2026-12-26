import type { Packet } from '../../../../bytepacking/Packet';
// 858 obf: bootstrap.bsh
export class FloorUnderlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 858 obf: bootstrap.bsh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1350 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 858 obf: bootstrap.bsh._bco
    getRGBA(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bsh._hfk
    getMaterialID(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bsh._hfl
    getMaterialScale(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bsh._bdb
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_1121: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_1121: this.#field_6
        };
    }

    // 858 obf: bootstrap.bsh.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1351 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_6686(arg0, var1);
        }
    }

    #method_6686(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g2();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.g2() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
