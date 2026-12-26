import type { Packet } from '../../../../bytepacking/Packet';
import { ColourUtils } from '../../../../math/colour/ColourUtils';

// 858 obf: bootstrap.ev.a
const field_5008 = 74;

// 858 obf: bootstrap.ev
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

    // 858 obf: bootstrap.ev.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1102 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 858 obf: bootstrap.ev._bco
    getRGBA(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.ev._hfk
    getMaterialID(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.ev._hfl
    getMaterialScale(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.ev._hfn
    getColour(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.ev._dpn
    getPriority(): number {
        return this.#field_7;
    }

    // 858 obf: bootstrap.ev._hfo
    getSmoothEdges(): boolean {
        return this.#field_8;
    }

    // 858 obf: bootstrap.ev._bdb
    serialize(): {
        myID: number;
        materialRgba: number;
        secondaryColour: number;
        textureID: number;
        textureScale: number;
        priority: number;
        smoothEdges: boolean;
        field_1121: boolean;
    } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            secondaryColour: this.#field_6,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            priority: this.#field_7,
            smoothEdges: this.#field_8,
            field_1121: this.#field_9
        };
    }

    // 858 obf: bootstrap.ev.decode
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
            this.#method_6705(arg0, var1);
        }
    }

    #method_6705(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = this.#method_6706(var1);
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
        } else if (arg1 === 3) {
            this.#field_4 = arg0.g2();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 5) {
        } else if (arg1 === 7) {
            const var2 = arg0.g3();
            if (var2 === 0xff00ff) {
                this.#field_6 = 0;
            } else {
                this.#field_6 = this.#method_6706(var2);
            }
        } else if (arg1 === 8) {
        } else if (arg1 === 9) {
            this.#field_5 = arg0.g2() / 128;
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
            this.#field_13 = arg0.g2();
        } else if (arg1 === 21) {
            this.#field_14 = arg0.g1();
        } else if (arg1 === 22) {
            this.#field_15 = arg0.g2();
        }
    }

    #method_6706(arg0: number): number {
        let var1 = ColourUtils.method_243(arg0);
        var1 = (((var1 & 127) * field_5008) / 127) | (var1 & -128);
        return (ColourUtils.method_241(var1) << 8) | 255;
    }
}
