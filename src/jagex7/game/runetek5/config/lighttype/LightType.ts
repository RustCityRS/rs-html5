import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 854 obf: bootstrap.bai
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 854 obf: bootstrap.bai.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1886 ');
        }
        this.#field_3 = PointLightAnimation.field_1527;
    }

    // 854 obf: bootstrap.bai._wkd
    method_1523(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bai._wkf
    getOffset(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bai._wkg
    method_1524(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bai._wki
    method_1525(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bai.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1887 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7890(arg0, var1);
        }
    }

    #method_7890(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_112();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_112();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_163();
        }
    }
}
