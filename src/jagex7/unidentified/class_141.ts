import type { Packet } from '../bytepacking/Packet';
import { ColourUtils } from '../math/colour/ColourUtils';

// 780 obf: bootstrap.oi.b
const field_5411 = 74;

// 780 obf: bootstrap.oi
export class class_141 {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    readonly #field_6 = 0;
    #field_7 = 8;
    #field_8 = false;
    #field_9 = true;
    #field_10 = 0;
    #field_11 = 64;
    #field_12 = 255;
    #field_13 = 63;
    #field_14 = 0;
    #field_15 = 64;

    // 780 obf: bootstrap.oi.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('853 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 780 obf: bootstrap.oi._bcn
    getRGBA(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.oi._gzw
    method_199(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.oi._gzx
    method_2133(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.oi._gzy
    method_2228(): number {
        return this.#field_6;
    }

    // 780 obf: bootstrap.oi._dpr
    method_1142(): number {
        return this.#field_7;
    }

    // 780 obf: bootstrap.oi._gzz
    method_2229(): boolean {
        return this.#field_8;
    }

    // 780 obf: bootstrap.oi._bcy
    serialize(): {
        myID: number;
        materialRgba: number;
        secondaryColour: number;
        textureID: number;
        textureScale: number;
        priority: number;
        smoothEdges: boolean;
        field_2742: boolean;
    } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            secondaryColour: this.#field_6,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            priority: this.#field_7,
            smoothEdges: this.#field_8,
            field_2742: this.#field_9
        };
    }

    // 780 obf: bootstrap.oi.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('854 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7619(arg0, var1);
        }
    }

    #method_7619(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = this.#method_7620(var1);
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
        } else if (arg1 === 3) {
            this.#field_4 = arg0.method_69();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 5) {
        } else if (arg1 === 7) {
            let var2 = arg0.g3();
            if (var2 === 0xff00ff) {
                var2 = 0;
            } else {
                var2 = this.#method_7620(var2);
            }
        } else if (arg1 === 8) {
        } else if (arg1 === 9) {
            this.#field_5 = arg0.method_69() / 128;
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
            this.#field_13 = arg0.method_69();
        } else if (arg1 === 21) {
            this.#field_14 = arg0.g1();
        } else if (arg1 === 22) {
            this.#field_15 = arg0.method_69();
        }
    }

    #method_7620(arg0: number): number {
        let var1 = ColourUtils.method_215(arg0);
        var1 = (((var1 & 127) * field_5411) / 127) | (var1 & -128);
        return (ColourUtils.method_214(var1) << 8) | 255;
    }
}
