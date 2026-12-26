import type { Packet } from '../../../../bytepacking/Packet';
// 858 obf: bootstrap.cx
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

    // 858 obf: bootstrap.cx.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1706 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_32 = [0, 0, 0];
    }

    // 858 obf: bootstrap.cx._vaq
    getDiffuseMaterialId(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.cx._vat
    getNormalMaterialId(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.cx._vau
    getPrimaryMaterialScale(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.cx._vav
    getSecondaryDiffuseMaterialId(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.cx._vax
    getSecondaryNormalMaterialId(): number {
        return this.#field_7;
    }

    // 858 obf: bootstrap.cx._vay
    getSecondaryMaterialScale(): number {
        return this.#field_8;
    }

    // 858 obf: bootstrap.cx._vba
    getBlendDuration(): number {
        return this.#field_9;
    }

    // 858 obf: bootstrap.cx._vbb
    getBlendMaskMaterialId(): number {
        return this.#field_10;
    }

    // 858 obf: bootstrap.cx._vbd
    getBlendMaskScale(): number {
        return this.#field_11;
    }

    // 858 obf: bootstrap.cx._vbe
    getBlendMaskSpeed(): number {
        return this.#field_12;
    }

    // 858 obf: bootstrap.cx._vbg
    getFoamMaterialId(): number {
        return this.#field_13;
    }

    // 858 obf: bootstrap.cx._vbi
    getFoamMaterialScale(): number {
        return this.#field_14;
    }

    // 858 obf: bootstrap.cx._vbk
    getReflectionStrength(): number {
        return this.#field_15;
    }

    // 858 obf: bootstrap.cx._vbm
    getSecondaryNormalStrength(): number {
        return this.#field_16;
    }

    // 858 obf: bootstrap.cx._vbn
    getNormalStrength(): number {
        return this.#field_17;
    }

    // 858 obf: bootstrap.cx._vbp
    getFresnelBias(): number {
        return this.#field_18;
    }

    // 858 obf: bootstrap.cx._vbr
    getWaterColour(): number {
        return this.#field_19;
    }

    // 858 obf: bootstrap.cx._vbt
    getColourEndDistance(): number {
        return this.#field_20;
    }

    // 858 obf: bootstrap.cx._vbv
    getColourStartDistance(): number {
        return this.#field_21;
    }

    // 858 obf: bootstrap.cx._vbw
    getWaveAmplitude(): number {
        return this.#field_22;
    }

    // 858 obf: bootstrap.cx._vbx
    getWavelength(): number {
        return this.#field_23;
    }

    // 858 obf: bootstrap.cx._vby
    getEdgeFadeDistance(): number {
        return this.#field_24;
    }

    // 858 obf: bootstrap.cx._vca
    getOpacityDepth(): number {
        return this.#field_25;
    }

    // 858 obf: bootstrap.cx._vcc
    getWaveDepth(): number {
        return this.#field_26;
    }

    // 858 obf: bootstrap.cx._vcd
    getBaseRgba(): number {
        return this.#field_27;
    }

    // 858 obf: bootstrap.cx._vcf
    getFoamDepth(): number {
        return this.#field_28;
    }

    // 858 obf: bootstrap.cx._vch
    getFoamRgba(): number {
        return this.#field_29;
    }

    // 858 obf: bootstrap.cx._vci
    getHeightOffset(): number {
        return this.#field_30;
    }

    // 858 obf: bootstrap.cx._vcj
    getSpecularShininess(): number {
        return this.#field_31;
    }

    // 858 obf: bootstrap.cx._ddk
    method_113(): number[] {
        return this.#field_32;
    }

    // 858 obf: bootstrap.cx._vck
    getSpecularFactor(): number {
        return this.#field_33;
    }

    // 858 obf: bootstrap.cx._bdb
    serialize(): {
        myID: number;
        primaryDiffuseMaterialId: number;
        primaryNormalMaterialId: number;
        primaryMaterialScale: number;
        secondaryDiffuseMaterialId$1: number;
        secondaryNormalMaterialId$1: number;
        secondaryMaterialScale$1: number;
        blendDuration$1: number;
        foamMaterialId$1: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        waterColour$1: number;
        colourEndDistance$1: number;
        colourStartDistance$1: number;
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
            primaryDiffuseMaterialId: this.#field_3,
            primaryNormalMaterialId: this.#field_4,
            primaryMaterialScale: this.#field_5,
            secondaryDiffuseMaterialId$1: this.#field_6,
            secondaryNormalMaterialId$1: this.#field_7,
            secondaryMaterialScale$1: this.#field_8,
            blendDuration$1: this.#field_9,
            foamMaterialId$1: this.#field_13,
            foamMaterialScale: this.#field_14,
            reflectionStrength: this.#field_15,
            secondaryNormalStrength: this.#field_16,
            normalStrength: this.#field_17,
            fresnelBias: this.#field_18,
            waterColour$1: this.#field_19,
            colourEndDistance$1: this.#field_20,
            colourStartDistance$1: this.#field_21,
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

    // 858 obf: bootstrap.cx.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1707 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_6699(arg0, var1);
        }
    }

    #method_6699(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.g2();
        } else if (arg1 === 2) {
            this.#field_5 = arg0.g2() / 256;
        } else if (arg1 === 3) {
            this.#field_6 = arg0.g2();
        } else if (arg1 === 4) {
            this.#field_8 = arg0.g2() / 256;
        } else if (arg1 === 5) {
            this.#field_15 = arg0.g2() / 256;
        } else if (arg1 === 6) {
            this.#field_19 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_20 = arg0.g2();
            this.#field_21 = arg0.g2();
        } else if (arg1 === 8) {
            this.#field_22 = arg0.g2();
        } else if (arg1 === 9) {
            this.#field_13 = arg0.g2();
        } else if (arg1 === 10) {
            this.#field_14 = arg0.g2() / 256;
        } else if (arg1 === 11) {
            this.#field_24 = arg0.g2();
        } else if (arg1 === 12) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_25 = arg0.g2();
        } else if (arg1 === 14) {
            this.#field_28 = arg0.g2();
        } else if (arg1 === 15) {
            this.#field_29 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_23 = arg0.g2();
        } else if (arg1 === 17) {
            this.#field_26 = arg0.g2();
        } else if (arg1 === 18) {
            this.#field_16 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_17 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_18 = arg0.g2() / 256;
        } else if (arg1 === 21) {
            this.#field_9 = arg0.g2();
        } else if (arg1 === 22) {
            this.#field_10 = arg0.g2();
        } else if (arg1 === 23) {
            this.#field_11 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_12 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_31 = arg0.g2() / 256;
        } else if (arg1 === 26) {
            this.#field_32 = [arg0.g2() / 256, arg0.g2() / 256, arg0.g2() / 256];
        } else if (arg1 === 27) {
            this.#field_33 = arg0.g2();
        } else if (arg1 === 28) {
            this.#field_30 = arg0.g2s();
        } else if (arg1 === 29) {
            this.#field_4 = arg0.g2();
        } else if (arg1 === 30) {
            this.#field_7 = arg0.g2();
        }
    }
}
