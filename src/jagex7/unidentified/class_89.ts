import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.buz
export class class_89 {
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

    // 780 obf: bootstrap.buz.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('1420 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_30 = [0, 0, 0];
    }

    // 780 obf: bootstrap.buz._toj
    method_2230(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.buz._tol
    method_2231(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.buz._tom
    method_2232(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.buz._ton
    method_2233(): number {
        return this.#field_6;
    }

    // 780 obf: bootstrap.buz._tor
    method_2234(): number {
        return this.#field_7;
    }

    // 780 obf: bootstrap.buz._tot
    method_2235(): number {
        return this.#field_8;
    }

    // 780 obf: bootstrap.buz._tov
    method_2236(): number {
        return this.#field_9;
    }

    // 780 obf: bootstrap.buz._tow
    method_2237(): number {
        return this.#field_10;
    }

    // 780 obf: bootstrap.buz._tox
    method_2238(): number {
        return this.#field_11;
    }

    // 780 obf: bootstrap.buz._toz
    method_2239(): number {
        return this.#field_12;
    }

    // 780 obf: bootstrap.buz._tpb
    method_2240(): number {
        return this.#field_13;
    }

    // 780 obf: bootstrap.buz._tpd
    method_2241(): number {
        return this.#field_14;
    }

    // 780 obf: bootstrap.buz._tpf
    method_2242(): number {
        return this.#field_15;
    }

    // 780 obf: bootstrap.buz._tpg
    method_2243(): number {
        return this.#field_16;
    }

    // 780 obf: bootstrap.buz._tpi
    method_2244(): number {
        return this.#field_17;
    }

    // 780 obf: bootstrap.buz._tpk
    method_2245(): number {
        return this.#field_18;
    }

    // 780 obf: bootstrap.buz._tpl
    method_2246(): number {
        return this.#field_19;
    }

    // 780 obf: bootstrap.buz._tpn
    method_2247(): number {
        return this.#field_20;
    }

    // 780 obf: bootstrap.buz._tpp
    method_2248(): number {
        return this.#field_21;
    }

    // 780 obf: bootstrap.buz._tpq
    method_2249(): number {
        return this.#field_22;
    }

    // 780 obf: bootstrap.buz._tps
    method_2250(): number {
        return this.#field_23;
    }

    // 780 obf: bootstrap.buz._tpu
    method_2251(): number {
        return this.#field_24;
    }

    // 780 obf: bootstrap.buz._tpw
    method_2252(): number {
        return this.#field_25;
    }

    // 780 obf: bootstrap.buz._tpy
    method_2253(): number {
        return this.#field_26;
    }

    // 780 obf: bootstrap.buz._tpz
    method_2254(): number {
        return this.#field_27;
    }

    // 780 obf: bootstrap.buz._tqb
    method_2255(): number {
        return this.#field_28;
    }

    // 780 obf: bootstrap.buz._tqd
    method_2256(): number {
        return this.#field_29;
    }

    // 780 obf: bootstrap.buz._ddh
    method_107(): number[] {
        return this.#field_30;
    }

    // 780 obf: bootstrap.buz._tqf
    method_2257(): number {
        return this.#field_31;
    }

    // 780 obf: bootstrap.buz._bcy
    serialize(): {
        myID: number;
        field_2850: number;
        field_2851: number;
        field_2852: number;
        field_2853: number;
        field_2854: number;
        field_2855: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_2856: number;
        field_2857: number;
        field_2858: number;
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
            field_2850: this.#field_3,
            field_2851: this.#field_4,
            field_2852: this.#field_5,
            field_2853: this.#field_6,
            field_2854: this.#field_7,
            field_2855: this.#field_11,
            foamMaterialScale: this.#field_12,
            reflectionStrength: this.#field_13,
            secondaryNormalStrength: this.#field_14,
            normalStrength: this.#field_15,
            fresnelBias: this.#field_16,
            field_2856: this.#field_17,
            field_2857: this.#field_18,
            field_2858: this.#field_19,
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

    // 780 obf: bootstrap.buz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1421 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7629(arg0, var1);
        }
    }

    #method_7629(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_69();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_69() / 256;
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_69();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.method_69() / 256;
        } else if (arg1 === 5) {
            this.#field_13 = arg0.method_69() / 256;
        } else if (arg1 === 6) {
            this.#field_17 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_18 = arg0.method_69();
            this.#field_19 = arg0.method_69();
        } else if (arg1 === 8) {
            this.#field_20 = arg0.method_69();
        } else if (arg1 === 9) {
            this.#field_11 = arg0.method_69();
        } else if (arg1 === 10) {
            this.#field_12 = arg0.method_69() / 256;
        } else if (arg1 === 11) {
            this.#field_22 = arg0.method_69();
        } else if (arg1 === 12) {
            this.#field_25 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_23 = arg0.method_69();
        } else if (arg1 === 14) {
            this.#field_26 = arg0.method_69();
        } else if (arg1 === 15) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_21 = arg0.method_69();
        } else if (arg1 === 17) {
            this.#field_24 = arg0.method_69();
        } else if (arg1 === 18) {
            this.#field_14 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_15 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_16 = arg0.method_69() / 256;
        } else if (arg1 === 21) {
            this.#field_7 = arg0.method_69();
        } else if (arg1 === 22) {
            this.#field_8 = arg0.method_69();
        } else if (arg1 === 23) {
            this.#field_9 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_10 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_29 = arg0.method_69() / 256;
        } else if (arg1 === 26) {
            this.#field_30 = [arg0.method_69() / 256, arg0.method_69() / 256, arg0.method_69() / 256];
        } else if (arg1 === 27) {
            this.#field_31 = arg0.method_69();
        } else if (arg1 === 28) {
            this.#field_28 = arg0.method_302();
        }
    }
}
