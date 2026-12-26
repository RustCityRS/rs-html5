import type { Packet } from '../bytepacking/Packet';
// 789 obf: bootstrap.bwc
export class class_106 {
    readonly #field_1: number;
    #field_3 = -1;
    #field_4 = 1;
    #field_5 = -1;
    #field_6 = 1;
    #field_7 = 0;
    #field_8 = -1;
    #field_9 = 1;
    #field_10 = 0;
    #field_11 = -1;
    #field_12 = 1;
    #field_13 = 0.7;
    #field_14 = 0.9;
    #field_15 = 0.9;
    #field_16 = 0.17;
    #field_17 = 0xffffff;
    #field_18 = 0;
    #field_19 = 0;
    #field_20 = 0;
    #field_21 = 1;
    #field_22 = 0;
    #field_23 = 128;
    #field_24 = 256;
    #field_25 = 0x5168ccdd;
    #field_26 = 32;
    #field_27 = 0xffffff03;
    #field_28 = 0;
    #field_29 = 0.5;
    #field_30;
    #field_31 = 800;

    // 789 obf: bootstrap.bwc.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('1246 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_30 = [0, 0, 0];
    }

    // 789 obf: bootstrap.bwc._uaj
    method_2849(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bwc._uak
    method_2850(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bwc._ual
    method_2851(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bwc._uan
    method_2852(): number {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bwc._uap
    method_2853(): number {
        return this.#field_7;
    }

    // 789 obf: bootstrap.bwc._uar
    method_2854(): number {
        return this.#field_8;
    }

    // 789 obf: bootstrap.bwc._uau
    method_2855(): number {
        return this.#field_9;
    }

    // 789 obf: bootstrap.bwc._uav
    method_2856(): number {
        return this.#field_10;
    }

    // 789 obf: bootstrap.bwc._uaw
    method_2857(): number {
        return this.#field_11;
    }

    // 789 obf: bootstrap.bwc._uay
    method_2858(): number {
        return this.#field_12;
    }

    // 789 obf: bootstrap.bwc._uaz
    method_2859(): number {
        return this.#field_13;
    }

    // 789 obf: bootstrap.bwc._ubb
    method_2860(): number {
        return this.#field_14;
    }

    // 789 obf: bootstrap.bwc._ubc
    method_2861(): number {
        return this.#field_15;
    }

    // 789 obf: bootstrap.bwc._ube
    method_2862(): number {
        return this.#field_16;
    }

    // 789 obf: bootstrap.bwc._ubf
    method_2863(): number {
        return this.#field_17;
    }

    // 789 obf: bootstrap.bwc._ubg
    method_2864(): number {
        return this.#field_18;
    }

    // 789 obf: bootstrap.bwc._ubi
    method_2865(): number {
        return this.#field_19;
    }

    // 789 obf: bootstrap.bwc._ubk
    method_2866(): number {
        return this.#field_20;
    }

    // 789 obf: bootstrap.bwc._ubm
    method_2867(): number {
        return this.#field_21;
    }

    // 789 obf: bootstrap.bwc._ubo
    method_2868(): number {
        return this.#field_22;
    }

    // 789 obf: bootstrap.bwc._ubq
    method_2869(): number {
        return this.#field_23;
    }

    // 789 obf: bootstrap.bwc._ubr
    method_2870(): number {
        return this.#field_24;
    }

    // 789 obf: bootstrap.bwc._ubs
    method_2871(): number {
        return this.#field_25;
    }

    // 789 obf: bootstrap.bwc._ubt
    method_2872(): number {
        return this.#field_26;
    }

    // 789 obf: bootstrap.bwc._ubu
    method_2873(): number {
        return this.#field_27;
    }

    // 789 obf: bootstrap.bwc._ubv
    method_2874(): number {
        return this.#field_28;
    }

    // 789 obf: bootstrap.bwc._ubx
    method_2875(): number {
        return this.#field_29;
    }

    // 789 obf: bootstrap.bwc._des
    method_85(): number[] {
        return this.#field_30;
    }

    // 789 obf: bootstrap.bwc._uby
    method_2876(): number {
        return this.#field_31;
    }

    // 789 obf: bootstrap.bwc._bch
    serialize(): {
        myID: number;
        field_3259: number;
        field_3260: number;
        field_3261: number;
        field_3262: number;
        field_3263: number;
        field_3264: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_3265: number;
        field_3266: number;
        field_3267: number;
        waveAmplitude: number;
        wavelength: number;
        edgeFadeDistance: number;
        opacityDepth: number;
        waveDepth: number;
        baseRgba: number;
        foamDepth: number;
        foamRgba: number;
        heightOffset: number;
        specularShininess: number;
        sunColour: number[];
        specularFactor: number;
    } {
        return {
            myID: this.#field_1,
            field_3259: this.#field_3,
            field_3260: this.#field_4,
            field_3261: this.#field_5,
            field_3262: this.#field_6,
            field_3263: this.#field_7,
            field_3264: this.#field_11,
            foamMaterialScale: this.#field_12,
            reflectionStrength: this.#field_13,
            secondaryNormalStrength: this.#field_14,
            normalStrength: this.#field_15,
            fresnelBias: this.#field_16,
            field_3265: this.#field_17,
            field_3266: this.#field_18,
            field_3267: this.#field_19,
            waveAmplitude: this.#field_20,
            wavelength: this.#field_21,
            edgeFadeDistance: this.#field_22,
            opacityDepth: this.#field_23,
            waveDepth: this.#field_24,
            baseRgba: this.#field_25,
            foamDepth: this.#field_26,
            foamRgba: this.#field_27,
            heightOffset: this.#field_28,
            specularShininess: this.#field_29,
            sunColour: this.#field_30,
            specularFactor: this.#field_31
        };
    }

    // 789 obf: bootstrap.bwc.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1247 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7734(arg0, var1);
        }
    }

    #method_7734(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_46();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_46() / 256;
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_46();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.method_46() / 256;
        } else if (arg1 === 5) {
            this.#field_13 = arg0.method_46() / 256;
        } else if (arg1 === 6) {
            this.#field_17 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_18 = arg0.method_46();
            this.#field_19 = arg0.method_46();
        } else if (arg1 === 8) {
            this.#field_20 = arg0.method_46();
        } else if (arg1 === 9) {
            this.#field_11 = arg0.method_46();
        } else if (arg1 === 10) {
            this.#field_12 = arg0.method_46() / 256;
        } else if (arg1 === 11) {
            this.#field_22 = arg0.method_46();
        } else if (arg1 === 12) {
            this.#field_25 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_23 = arg0.method_46();
        } else if (arg1 === 14) {
            this.#field_26 = arg0.method_46();
        } else if (arg1 === 15) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_21 = arg0.method_46();
        } else if (arg1 === 17) {
            this.#field_24 = arg0.method_46();
        } else if (arg1 === 18) {
            this.#field_14 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_15 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_16 = arg0.method_46() / 256;
        } else if (arg1 === 21) {
            this.#field_7 = arg0.method_46();
        } else if (arg1 === 22) {
            this.#field_8 = arg0.method_46();
        } else if (arg1 === 23) {
            this.#field_9 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_10 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_29 = arg0.method_46() / 256;
        } else if (arg1 === 26) {
            this.#field_30 = [arg0.method_46() / 256, arg0.method_46() / 256, arg0.method_46() / 256];
        } else if (arg1 === 27) {
            this.#field_31 = arg0.method_46();
        } else if (arg1 === 28) {
            this.#field_28 = arg0.method_292();
        }
    }
}
