import type { Packet } from '../../../../bytepacking/Packet';
// 789 obf: bootstrap.by
export class FloorUnderlayType {
    readonly #field_1: number;
    #field_3 = 0;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = true;

    // 789 obf: bootstrap.by.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('917 ');
        }
        this.#field_1 = arg0.myID;
    }

    // 789 obf: bootstrap.by._bbx
    getRGBA(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.by._hbz
    method_735(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.by._hcb
    method_3750(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.by._bch
    serialize(): { myID: number; materialRgba: number; textureID: number; textureScale: number; field_1629: boolean } {
        return {
            myID: this.#field_1,
            materialRgba: this.#field_3,
            textureID: this.#field_4,
            textureScale: this.#field_5,
            field_1629: this.#field_6
        };
    }

    // 789 obf: bootstrap.by.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('918 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7856(arg0, var1);
        }
    }

    #method_7856(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g3();
            if (var1 === 0xff00ff) {
                this.#field_3 = 0;
            } else {
                this.#field_3 = (var1 << 8) | 255;
            }
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_46();
            if (this.#field_4 === 65535) {
                this.#field_4 = -1;
            }
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_46() / 128;
        } else if (arg1 === 4) {
            this.#field_6 = false;
        } else if (arg1 === 5) {
        }
    }
}
