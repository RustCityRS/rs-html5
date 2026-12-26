import type { Packet } from '../../../../bytepacking/Packet';
import { ColourUtils } from '../../../../math/colour/ColourUtils';

// 854 obf: bootstrap.hn.a
const field_6540 = 74;

// 854 obf: bootstrap.hn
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

    // 854 obf: bootstrap.hn.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1238 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 854 obf: bootstrap.hn._bcl
    getRGBA(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.hn._hfy
    method_810(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.hn._hfz
    method_3756(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.hn._hgb
    method_3785(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.hn._dpn
    method_976(): number {
        return this.#field_7;
    }

    // 854 obf: bootstrap.hn._hgc
    method_3786(): boolean {
        return this.#field_8;
    }

    // 854 obf: bootstrap.hn._bcw
    serialize(): {
        myID: number;
        materialRgba: number;
        secondaryColour: number;
        textureID: number;
        textureScale: number;
        priority: number;
        smoothEdges: boolean;
        field_1742: boolean;
    } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            secondaryColour: this.#field_6,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            priority: this.#field_7,
            smoothEdges: this.#field_8,
            field_1742: this.#field_9
        };
    }

    // 854 obf: bootstrap.hn.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1239 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_8009(arg0, var1);
        }
    }

    #method_8009(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = this.#method_8010(var1);
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
        } else if (arg1 === 3) {
            this.#field_4 = arg0.method_112();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 5) {
        } else if (arg1 === 7) {
            const var2 = arg0.g3();
            if (var2 === 0xff00ff) {
                this.#field_6 = 0;
            } else {
                this.#field_6 = this.#method_8010(var2);
            }
        } else if (arg1 === 8) {
        } else if (arg1 === 9) {
            this.#field_5 = arg0.method_112() / 128;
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
            this.#field_13 = arg0.method_112();
        } else if (arg1 === 21) {
            this.#field_14 = arg0.g1();
        } else if (arg1 === 22) {
            this.#field_15 = arg0.method_112();
        }
    }

    #method_8010(arg0: number): number {
        let var1 = ColourUtils.method_408(arg0);
        var1 = (((var1 & 127) * field_6540) / 127) | (var1 & -128);
        return (ColourUtils.method_406(var1) << 8) | 255;
    }
}
