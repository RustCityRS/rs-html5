import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.btu
export class class_81 {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 780 obf: bootstrap.btu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('1102 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 780 obf: bootstrap.btu._bcn
    getRGBA(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.btu._gzw
    method_199(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.btu._gzx
    method_2133(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.btu._bcy
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_2742: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_2742: this.#field_6
        };
    }

    // 780 obf: bootstrap.btu.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1103 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7604(arg0, var1);
        }
    }

    #method_7604(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_69();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_69() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
