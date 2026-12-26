import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 789 obf: bootstrap.ja
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 789 obf: bootstrap.ja.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('1290 ');
        }
        this.#field_3 = PointLightAnimation.field_3611;
    }

    // 789 obf: bootstrap.ja._vhd
    method_3289(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.ja._vhf
    getOffset(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.ja._vhh
    method_3290(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.ja._vhj
    method_3291(): number {
        return this.#field_6;
    }

    // 789 obf: bootstrap.ja.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1291 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7800(arg0, var1);
        }
    }

    #method_7800(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_46();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_46();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_292();
        }
    }
}
