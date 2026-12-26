import type { Packet } from '../../../../bytepacking/Packet';
// 855 obf: bootstrap.brq
export class WaterType {
    readonly #field_1: number;
    #field_3 = -1;
    #field_4 = -1;
    #field_5 = 1;
    #field_6 = -1;
    #field_7 = -1;
    #field_8 = 1;
    #field_9 = 0;
    #field_10 = -1;
    #field_11 = 1;
    #field_12 = 0;
    #field_13 = -1;
    #field_14 = 1;
    #field_15 = 0.7;
    #field_16 = 0.9;
    #field_17 = 0.9;
    #field_18 = 0.17;
    #field_19 = 0xffffff;
    #field_20 = 0;
    #field_21 = 0;
    #field_22 = 0;
    #field_23 = 1;
    #field_24 = 0;
    #field_25 = 128;
    #field_26 = 256;
    #field_27 = 0x5168ccdd;
    #field_28 = 32;
    #field_29 = 0xffffff03;
    #field_30 = 0;
    #field_31 = 0.5;
    #field_32;
    #field_33 = 800;

    // 855 obf: bootstrap.brq.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1633 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_32 = [0, 0, 0];
    }

    // 855 obf: bootstrap.brq._vbx
    method_2667(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.brq._vby
    method_2668(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.brq._vbz
    method_2669(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.brq._vca
    method_2670(): number {
        return this.#field_6;
    }

    // 855 obf: bootstrap.brq._vcb
    method_2671(): number {
        return this.#field_7;
    }

    // 855 obf: bootstrap.brq._vcd
    method_2672(): number {
        return this.#field_8;
    }

    // 855 obf: bootstrap.brq._vcf
    method_2673(): number {
        return this.#field_9;
    }

    // 855 obf: bootstrap.brq._vcg
    method_2676(): number {
        return this.#field_10;
    }

    // 855 obf: bootstrap.brq._vch
    method_2677(): number {
        return this.#field_11;
    }

    // 855 obf: bootstrap.brq._vci
    method_2678(): number {
        return this.#field_12;
    }

    // 855 obf: bootstrap.brq._vck
    method_2674(): number {
        return this.#field_13;
    }

    // 855 obf: bootstrap.brq._vcl
    method_2675(): number {
        return this.#field_14;
    }

    // 855 obf: bootstrap.brq._vcn
    method_2663(): number {
        return this.#field_15;
    }

    // 855 obf: bootstrap.brq._vco
    method_2664(): number {
        return this.#field_16;
    }

    // 855 obf: bootstrap.brq._vcp
    method_2665(): number {
        return this.#field_17;
    }

    // 855 obf: bootstrap.brq._vcr
    method_2666(): number {
        return this.#field_18;
    }

    // 855 obf: bootstrap.brq._vct
    method_2662(): number {
        return this.#field_19;
    }

    // 855 obf: bootstrap.brq._vcu
    method_2660(): number {
        return this.#field_20;
    }

    // 855 obf: bootstrap.brq._vcv
    method_2661(): number {
        return this.#field_21;
    }

    // 855 obf: bootstrap.brq._vcx
    method_2650(): number {
        return this.#field_22;
    }

    // 855 obf: bootstrap.brq._vcz
    method_2651(): number {
        return this.#field_23;
    }

    // 855 obf: bootstrap.brq._vda
    method_2652(): number {
        return this.#field_24;
    }

    // 855 obf: bootstrap.brq._vdc
    method_2653(): number {
        return this.#field_25;
    }

    // 855 obf: bootstrap.brq._vdd
    method_2654(): number {
        return this.#field_26;
    }

    // 855 obf: bootstrap.brq._vde
    method_2649(): number {
        return this.#field_27;
    }

    // 855 obf: bootstrap.brq._vdf
    method_2655(): number {
        return this.#field_28;
    }

    // 855 obf: bootstrap.brq._vdg
    method_2656(): number {
        return this.#field_29;
    }

    // 855 obf: bootstrap.brq._vdi
    method_2657(): number {
        return this.#field_30;
    }

    // 855 obf: bootstrap.brq._vdk
    method_2658(): number {
        return this.#field_31;
    }

    // 855 obf: bootstrap.brq._dcy
    method_45(): number[] {
        return this.#field_32;
    }

    // 855 obf: bootstrap.brq._vdl
    method_2659(): number {
        return this.#field_33;
    }

    // 855 obf: bootstrap.brq._bcq
    serialize(): {
        myID: number;
        field_4016: number;
        field_4017: number;
        field_4018: number;
        field_4019: number;
        field_4020: number;
        field_4021: number;
        field_4022: number;
        field_4023: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_4024: number;
        field_4025: number;
        field_4026: number;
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
            field_4016: this.#field_3,
            field_4017: this.#field_4,
            field_4018: this.#field_5,
            field_4019: this.#field_6,
            field_4020: this.#field_7,
            field_4021: this.#field_8,
            field_4022: this.#field_9,
            field_4023: this.#field_13,
            foamMaterialScale: this.#field_14,
            reflectionStrength: this.#field_15,
            secondaryNormalStrength: this.#field_16,
            normalStrength: this.#field_17,
            fresnelBias: this.#field_18,
            field_4024: this.#field_19,
            field_4025: this.#field_20,
            field_4026: this.#field_21,
            waveAmplitude: this.#field_22,
            wavelength: this.#field_23,
            edgeFadeDistance: this.#field_24,
            opacityDepth: this.#field_25,
            waveDepth: this.#field_26,
            baseRgba: this.#field_27,
            foamDepth: this.#field_28,
            foamRgba: this.#field_29,
            heightOffset: this.#field_30,
            specularShininess: this.#field_31,
            sunColour: this.#field_32,
            specularFactor: this.#field_33
        };
    }

    // 855 obf: bootstrap.brq.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1634 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7987(arg0, var1);
        }
    }

    #method_7987(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_142();
        } else if (arg1 === 2) {
            this.#field_5 = arg0.method_142() / 256;
        } else if (arg1 === 3) {
            this.#field_6 = arg0.method_142();
        } else if (arg1 === 4) {
            this.#field_8 = arg0.method_142() / 256;
        } else if (arg1 === 5) {
            this.#field_15 = arg0.method_142() / 256;
        } else if (arg1 === 6) {
            this.#field_19 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_20 = arg0.method_142();
            this.#field_21 = arg0.method_142();
        } else if (arg1 === 8) {
            this.#field_22 = arg0.method_142();
        } else if (arg1 === 9) {
            this.#field_13 = arg0.method_142();
        } else if (arg1 === 10) {
            this.#field_14 = arg0.method_142() / 256;
        } else if (arg1 === 11) {
            this.#field_24 = arg0.method_142();
        } else if (arg1 === 12) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_25 = arg0.method_142();
        } else if (arg1 === 14) {
            this.#field_28 = arg0.method_142();
        } else if (arg1 === 15) {
            this.#field_29 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_23 = arg0.method_142();
        } else if (arg1 === 17) {
            this.#field_26 = arg0.method_142();
        } else if (arg1 === 18) {
            this.#field_16 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_17 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_18 = arg0.method_142() / 256;
        } else if (arg1 === 21) {
            this.#field_9 = arg0.method_142();
        } else if (arg1 === 22) {
            this.#field_10 = arg0.method_142();
        } else if (arg1 === 23) {
            this.#field_11 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_12 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_31 = arg0.method_142() / 256;
        } else if (arg1 === 26) {
            this.#field_32 = [arg0.method_142() / 256, arg0.method_142() / 256, arg0.method_142() / 256];
        } else if (arg1 === 27) {
            this.#field_33 = arg0.method_142();
        } else if (arg1 === 28) {
            this.#field_30 = arg0.method_647();
        } else if (arg1 === 29) {
            this.#field_4 = arg0.method_142();
        } else if (arg1 === 30) {
            this.#field_7 = arg0.method_142();
        }
    }
}
