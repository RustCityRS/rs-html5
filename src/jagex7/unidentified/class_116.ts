import type { Packet } from '../bytepacking/Packet';
import { ColourUtils } from '../math/colour/ColourUtils';

// 789 obf: bootstrap.bzn.a
const field_6337 = 74;

// 789 obf: bootstrap.bzn
export class class_116 {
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

    // 789 obf: bootstrap.bzn.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('667 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 789 obf: bootstrap.bzn._bbx
    getRGBA(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bzn._hbz
    method_735(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bzn._hcb
    method_3750(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bzn._hcc
    method_3751(): number {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bzn._dpz
    method_1223(): number {
        return this.#field_7;
    }

    // 789 obf: bootstrap.bzn._hcd
    method_3752(): boolean {
        return this.#field_8;
    }

    // 789 obf: bootstrap.bzn._bch
    serialize(): {
        myID: number;
        materialRgba: number;
        secondaryColour: number;
        textureID: number;
        textureScale: number;
        priority: number;
        smoothEdges: boolean;
        field_1629: boolean;
    } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            secondaryColour: this.#field_6,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            priority: this.#field_7,
            smoothEdges: this.#field_8,
            field_1629: this.#field_9
        };
    }

    // 789 obf: bootstrap.bzn.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('668 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7849(arg0, var1);
        }
    }

    #method_7849(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = this.#method_7850(var1);
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.g1();
        } else if (arg1 === 3) {
            this.#field_4 = arg0.method_46();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 5) {
        } else if (arg1 === 7) {
            let var2 = arg0.g3();
            if (var2 === 0xff00ff) {
                var2 = 0;
            } else {
                var2 = this.#method_7850(var2);
            }
        } else if (arg1 === 8) {
        } else if (arg1 === 9) {
            this.#field_5 = arg0.method_46() / 128;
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
            this.#field_13 = arg0.method_46();
        } else if (arg1 === 21) {
            this.#field_14 = arg0.g1();
        } else if (arg1 === 22) {
            this.#field_15 = arg0.method_46();
        }
    }

    #method_7850(arg0: number): number {
        let var1 = ColourUtils.method_110(arg0);
        var1 = (((var1 & 127) * field_6337) / 127) | (var1 & -128);
        return (ColourUtils.method_109(var1) << 8) | 255;
    }
}
