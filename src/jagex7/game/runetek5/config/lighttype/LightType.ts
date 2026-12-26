import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 858 obf: bootstrap.bmz
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 858 obf: bootstrap.bmz.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1752 ');
        }
        this.#field_3 = PointLightAnimation.field_1365;
    }

    // 858 obf: bootstrap.bmz._wjc
    getFunction(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bmz._wjd
    getOffset(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bmz._wjf
    getAmplitude(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bmz._wjg
    getFrequency(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bmz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1753 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_6692(arg0, var1);
        }
    }

    #method_6692(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.g2();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.g2();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g2s();
        }
    }
}
