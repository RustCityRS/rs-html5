import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 822 obf: bootstrap.bjm
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 822 obf: bootstrap.bjm.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1607 ');
        }
        this.#field_3 = PointLightAnimation.field_3677;
    }

    // 822 obf: bootstrap.bjm._vwl
    method_3590(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bjm._vwm
    getOffset(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bjm._vwn
    method_3591(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bjm._vwp
    method_3592(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bjm.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1608 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_8001(arg0, var1);
        }
    }

    #method_8001(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_116();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_116();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_572();
        }
    }
}
