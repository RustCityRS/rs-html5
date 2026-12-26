import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 780 obf: bootstrap.bvo
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 780 obf: bootstrap.bvo.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('1464 ');
        }
        this.#field_3 = PointLightAnimation.field_2664;
    }

    // 780 obf: bootstrap.bvo._utq
    method_1992(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bvo._utr
    getOffset(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bvo._utt
    method_1993(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bvo._utv
    method_1994(): number {
        return this.#field_6;
    }

    // 780 obf: bootstrap.bvo.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1465 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7574(arg0, var1);
        }
    }

    #method_7574(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_69();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_69();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_302();
        }
    }
}
