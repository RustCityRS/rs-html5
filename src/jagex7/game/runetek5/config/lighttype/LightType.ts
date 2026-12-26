import type { Packet } from '../../../../bytepacking/Packet';
import { PointLightAnimation } from '../../scene/PointLightAnimation';

// 783 obf: bootstrap.bgn
export class LightType {
    #field_3;
    #field_4 = 0;
    #field_5 = 2048;
    #field_6 = 2048;

    // 783 obf: bootstrap.bgn.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1749 ');
        }
        this.#field_3 = PointLightAnimation.field_3389;
    }

    // 783 obf: bootstrap.bgn._uur
    method_3126(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bgn._uus
    getOffset(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bgn._uut
    method_3127(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bgn._uuv
    method_3128(): number {
        return this.#field_6;
    }

    // 783 obf: bootstrap.bgn.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1750 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7756(arg0, var1);
        }
    }

    #method_7756(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g1();
        } else if (arg1 === 2) {
            this.#field_6 = arg0.method_171();
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_171();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.method_188();
        }
    }
}
