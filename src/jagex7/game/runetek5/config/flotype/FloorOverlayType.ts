import type { Packet } from '../../../../bytepacking/Packet';
import { ColourUtils } from '../../../../math/colour/ColourUtils';

// 831 obf: bootstrap.hd.a
const field_6547 = 74;

// 831 obf: bootstrap.hd
export class FloorOverlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = 0;
    #field_7 = 8;
    #field_8 = false;
    #field_9 = true;
    #field_10 = 0;
    #field_11 = 64;
    #field_12 = 255;
    #field_13 = 63;
    #field_14 = 0;
    #field_15 = 64;

    // 831 obf: bootstrap.hd.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('238 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 831 obf: bootstrap.hd._bdb
    getRGBA(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.hd._hhw
    method_659(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.hd._hhx
    method_3704(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.hd._hhy
    method_3705(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.hd._drr
    method_1227(): number {
        return this.#field_7;
    }

    // 831 obf: bootstrap.hd._hia
    method_3706(): boolean {
        return this.#field_8;
    }

    // 831 obf: bootstrap.hd._bdo
    serialize(): {
        myID: number;
        materialRgba: number;
        secondaryColour: number;
        textureID: number;
        textureScale: number;
        priority: number;
        smoothEdges: boolean;
        field_2114: boolean;
    } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            secondaryColour: this.#field_6,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            priority: this.#field_7,
            smoothEdges: this.#field_8,
            field_2114: this.#field_9
        };
    }

    // 831 obf: bootstrap.hd.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('239 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7983(arg0, var1);
        }
    }

    #method_7983(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = this.#method_7984(var1);
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
        } else if (arg1 === 3) {
            this.#field_4 = arg0.method_226();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 5) {
        } else if (arg1 === 7) {
            const var2 = arg0.g3();
            if (var2 === 0xff00ff) {
                this.#field_6 = 0;
            } else {
                this.#field_6 = this.#method_7984(var2);
            }
        } else if (arg1 === 8) {
        } else if (arg1 === 9) {
            this.#field_5 = arg0.method_226() / 128;
        } else if (arg1 === 10) {
            this.#field_9 = false;
        } else if (arg1 === 11) {
            this.#field_7 = arg0.g1();
        } else if (arg1 === 12) {
            this.#field_8 = true;
        } else if (arg1 === 13) {
            this.#field_10 = arg0.g3();
        } else if (arg1 === 14) {
            this.#field_11 = arg0.g1() * 4;
        } else if (arg1 === 16) {
            this.#field_12 = arg0.g1();
        } else if (arg1 === 20) {
            this.#field_13 = arg0.method_226();
        } else if (arg1 === 21) {
            this.#field_14 = arg0.g1();
        } else if (arg1 === 22) {
            this.#field_15 = arg0.method_226();
        }
    }

    #method_7984(arg0: number): number {
        let var1 = ColourUtils.method_91(arg0);
        var1 = (((var1 & 127) * field_6547) / 127) | (var1 & -128);
        return (ColourUtils.method_89(var1) << 8) | 255;
    }
}
