import type { Packet } from '../../../../bytepacking/Packet';
// 822 obf: bootstrap.qe
export class FloorUnderlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 822 obf: bootstrap.qe.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1222 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 822 obf: bootstrap.qe._bcs
    getRGBA(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.qe._hfq
    method_587(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.qe._hfs
    method_3495(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.qe._bdd
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_1087: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_1087: this.#field_6
        };
    }

    // 822 obf: bootstrap.qe.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1223 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7935(arg0, var1);
        }
    }

    #method_7935(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_116();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_116() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
