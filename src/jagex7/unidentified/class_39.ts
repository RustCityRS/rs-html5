import type { Packet } from '../bytepacking/Packet';
// 783 obf: bootstrap.bkg
export class class_39 {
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

    // 783 obf: bootstrap.bkg.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1705 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_30 = [0, 0, 0];
    }

    // 783 obf: bootstrap.bkg._tpp
    method_3161(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bkg._tpr
    method_3162(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bkg._tps
    method_3163(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bkg._tpt
    method_3164(): number {
        return this.#field_6;
    }

    // 783 obf: bootstrap.bkg._tpv
    method_3165(): number {
        return this.#field_7;
    }

    // 783 obf: bootstrap.bkg._tpw
    method_3168(): number {
        return this.#field_8;
    }

    // 783 obf: bootstrap.bkg._tpx
    method_3169(): number {
        return this.#field_9;
    }

    // 783 obf: bootstrap.bkg._tpz
    method_3170(): number {
        return this.#field_10;
    }

    // 783 obf: bootstrap.bkg._tqa
    method_3166(): number {
        return this.#field_11;
    }

    // 783 obf: bootstrap.bkg._tqb
    method_3167(): number {
        return this.#field_12;
    }

    // 783 obf: bootstrap.bkg._tqd
    method_3157(): number {
        return this.#field_13;
    }

    // 783 obf: bootstrap.bkg._tqe
    method_3158(): number {
        return this.#field_14;
    }

    // 783 obf: bootstrap.bkg._tqf
    method_3159(): number {
        return this.#field_15;
    }

    // 783 obf: bootstrap.bkg._tqg
    method_3160(): number {
        return this.#field_16;
    }

    // 783 obf: bootstrap.bkg._tqi
    method_3156(): number {
        return this.#field_17;
    }

    // 783 obf: bootstrap.bkg._tqk
    method_3154(): number {
        return this.#field_18;
    }

    // 783 obf: bootstrap.bkg._tql
    method_3155(): number {
        return this.#field_19;
    }

    // 783 obf: bootstrap.bkg._tqn
    method_3144(): number {
        return this.#field_20;
    }

    // 783 obf: bootstrap.bkg._tqo
    method_3145(): number {
        return this.#field_21;
    }

    // 783 obf: bootstrap.bkg._tqq
    method_3146(): number {
        return this.#field_22;
    }

    // 783 obf: bootstrap.bkg._tqr
    method_3147(): number {
        return this.#field_23;
    }

    // 783 obf: bootstrap.bkg._tqt
    method_3148(): number {
        return this.#field_24;
    }

    // 783 obf: bootstrap.bkg._tqu
    method_3143(): number {
        return this.#field_25;
    }

    // 783 obf: bootstrap.bkg._tqw
    method_3149(): number {
        return this.#field_26;
    }

    // 783 obf: bootstrap.bkg._tqy
    method_3150(): number {
        return this.#field_27;
    }

    // 783 obf: bootstrap.bkg._tra
    method_3151(): number {
        return this.#field_28;
    }

    // 783 obf: bootstrap.bkg._trc
    method_3152(): number {
        return this.#field_29;
    }

    // 783 obf: bootstrap.bkg._dde
    method_858(): number[] {
        return this.#field_30;
    }

    // 783 obf: bootstrap.bkg._tre
    method_3153(): number {
        return this.#field_31;
    }

    // 783 obf: bootstrap.bkg._bcp
    serialize(): {
        myID: number;
        field_3887: number;
        field_3888: number;
        field_3889: number;
        field_3890: number;
        field_3891: number;
        field_3892: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_3893: number;
        field_3894: number;
        field_3895: number;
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
            field_3887: this.#field_3,
            field_3888: this.#field_4,
            field_3889: this.#field_5,
            field_3890: this.#field_6,
            field_3891: this.#field_7,
            field_3892: this.#field_11,
            foamMaterialScale: this.#field_12,
            reflectionStrength: this.#field_13,
            secondaryNormalStrength: this.#field_14,
            normalStrength: this.#field_15,
            fresnelBias: this.#field_16,
            field_3893: this.#field_17,
            field_3894: this.#field_18,
            field_3895: this.#field_19,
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

    // 783 obf: bootstrap.bkg.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1706 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7739(arg0, var1);
        }
    }

    #method_7739(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_171();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_171() / 256;
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_171();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.method_171() / 256;
        } else if (arg1 === 5) {
            this.#field_13 = arg0.method_171() / 256;
        } else if (arg1 === 6) {
            this.#field_17 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_18 = arg0.method_171();
            this.#field_19 = arg0.method_171();
        } else if (arg1 === 8) {
            this.#field_20 = arg0.method_171();
        } else if (arg1 === 9) {
            this.#field_11 = arg0.method_171();
        } else if (arg1 === 10) {
            this.#field_12 = arg0.method_171() / 256;
        } else if (arg1 === 11) {
            this.#field_22 = arg0.method_171();
        } else if (arg1 === 12) {
            this.#field_25 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_23 = arg0.method_171();
        } else if (arg1 === 14) {
            this.#field_26 = arg0.method_171();
        } else if (arg1 === 15) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_21 = arg0.method_171();
        } else if (arg1 === 17) {
            this.#field_24 = arg0.method_171();
        } else if (arg1 === 18) {
            this.#field_14 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_15 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_16 = arg0.method_171() / 256;
        } else if (arg1 === 21) {
            this.#field_7 = arg0.method_171();
        } else if (arg1 === 22) {
            this.#field_8 = arg0.method_171();
        } else if (arg1 === 23) {
            this.#field_9 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_10 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_29 = arg0.method_171() / 256;
        } else if (arg1 === 26) {
            this.#field_30 = [arg0.method_171() / 256, arg0.method_171() / 256, arg0.method_171() / 256];
        } else if (arg1 === 27) {
            this.#field_31 = arg0.method_171();
        } else if (arg1 === 28) {
            this.#field_28 = arg0.method_188();
        }
    }
}
