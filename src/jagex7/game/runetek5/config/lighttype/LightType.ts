import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 831 obf: bootstrap.iq
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 831 obf: bootstrap.iq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('869 ');
        }
        this.#field_3 = PointLightAnimation.field_3694;
    }

    // 831 obf: bootstrap.iq._wgo
    method_3367(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.iq._wgp
    getOffset(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.iq._wgq
    method_3368(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.iq._wgs
    method_3369(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.iq.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('870 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7980(arg0, var1);
        }
    }

    #method_7980(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_226();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_226();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_227();
        }
    }
}
