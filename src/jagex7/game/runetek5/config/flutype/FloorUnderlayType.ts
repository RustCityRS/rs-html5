import type { Packet } from '../../../../bytepacking/Packet';
// 783 obf: bootstrap.bdw
export class FloorUnderlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 783 obf: bootstrap.bdw.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1379 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 783 obf: bootstrap.bdw._bcc
    getRGBA(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bdw._gzm
    method_300(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bdw._gzn
    method_3738(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bdw._bcp
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_2342: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_2342: this.#field_6
        };
    }

    // 783 obf: bootstrap.bdw.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1380 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7726(arg0, var1);
        }
    }

    #method_7726(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_171();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_171() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
