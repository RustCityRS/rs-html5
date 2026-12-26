import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 855 obf: bootstrap.bnh
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 855 obf: bootstrap.bnh.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1677 ');
        }
        this.#field_3 = PointLightAnimation.field_2815;
    }

    // 855 obf: bootstrap.bnh._wjr
    method_2547(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bnh._wjt
    getOffset(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bnh._wjv
    method_2548(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bnh._wjw
    method_2549(): number {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bnh.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1678 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7986(arg0, var1);
        }
    }

    #method_7986(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_142();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_142();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_647();
        }
    }
}
