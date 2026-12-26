import type { Packet } from '../../../../bytepacking/Packet';
// 854 obf: bootstrap.ow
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

    // 854 obf: bootstrap.ow.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1842 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_32 = [0, 0, 0];
    }

    // 854 obf: bootstrap.ow._vcb
    method_1875(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.ow._vcd
    method_1876(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.ow._vcf
    method_1877(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.ow._vch
    method_1878(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.ow._vci
    method_1879(): number {
        return this.#field_7;
    }

    // 854 obf: bootstrap.ow._vck
    method_1880(): number {
        return this.#field_8;
    }

    // 854 obf: bootstrap.ow._vcl
    method_1881(): number {
        return this.#field_9;
    }

    // 854 obf: bootstrap.ow._vcm
    method_1884(): number {
        return this.#field_10;
    }

    // 854 obf: bootstrap.ow._vco
    method_1885(): number {
        return this.#field_11;
    }

    // 854 obf: bootstrap.ow._vcq
    method_1886(): number {
        return this.#field_12;
    }

    // 854 obf: bootstrap.ow._vcs
    method_1882(): number {
        return this.#field_13;
    }

    // 854 obf: bootstrap.ow._vcu
    method_1883(): number {
        return this.#field_14;
    }

    // 854 obf: bootstrap.ow._vcw
    method_1871(): number {
        return this.#field_15;
    }

    // 854 obf: bootstrap.ow._vcy
    method_1872(): number {
        return this.#field_16;
    }

    // 854 obf: bootstrap.ow._vda
    method_1873(): number {
        return this.#field_17;
    }

    // 854 obf: bootstrap.ow._vdd
    method_1874(): number {
        return this.#field_18;
    }

    // 854 obf: bootstrap.ow._vdf
    method_1870(): number {
        return this.#field_19;
    }

    // 854 obf: bootstrap.ow._vdh
    method_1868(): number {
        return this.#field_20;
    }

    // 854 obf: bootstrap.ow._vdi
    method_1869(): number {
        return this.#field_21;
    }

    // 854 obf: bootstrap.ow._vdj
    method_1858(): number {
        return this.#field_22;
    }

    // 854 obf: bootstrap.ow._vdl
    method_1859(): number {
        return this.#field_23;
    }

    // 854 obf: bootstrap.ow._vdm
    method_1860(): number {
        return this.#field_24;
    }

    // 854 obf: bootstrap.ow._vdo
    method_1861(): number {
        return this.#field_25;
    }

    // 854 obf: bootstrap.ow._vdp
    method_1862(): number {
        return this.#field_26;
    }

    // 854 obf: bootstrap.ow._vdq
    method_1857(): number {
        return this.#field_27;
    }

    // 854 obf: bootstrap.ow._vdr
    method_1863(): number {
        return this.#field_28;
    }

    // 854 obf: bootstrap.ow._vdt
    method_1864(): number {
        return this.#field_29;
    }

    // 854 obf: bootstrap.ow._vdu
    method_1865(): number {
        return this.#field_30;
    }

    // 854 obf: bootstrap.ow._vdw
    method_1866(): number {
        return this.#field_31;
    }

    // 854 obf: bootstrap.ow._ddf
    method_372(): number[] {
        return this.#field_32;
    }

    // 854 obf: bootstrap.ow._vdy
    method_1867(): number {
        return this.#field_33;
    }

    // 854 obf: bootstrap.ow._bcw
    serialize(): {
        myID: number;
        field_3419: number;
        field_3420: number;
        field_3421: number;
        field_3422: number;
        field_3423: number;
        field_3424: number;
        field_3425: number;
        field_3426: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_3427: number;
        field_3428: number;
        field_3429: number;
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
            field_3419: this.#field_3,
            field_3420: this.#field_4,
            field_3421: this.#field_5,
            field_3422: this.#field_6,
            field_3423: this.#field_7,
            field_3424: this.#field_8,
            field_3425: this.#field_9,
            field_3426: this.#field_13,
            foamMaterialScale: this.#field_14,
            reflectionStrength: this.#field_15,
            secondaryNormalStrength: this.#field_16,
            normalStrength: this.#field_17,
            fresnelBias: this.#field_18,
            field_3427: this.#field_19,
            field_3428: this.#field_20,
            field_3429: this.#field_21,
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

    // 854 obf: bootstrap.ow.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1843 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7886(arg0, var1);
        }
    }

    #method_7886(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_112();
        } else if (arg1 === 2) {
            this.#field_5 = arg0.method_112() / 256;
        } else if (arg1 === 3) {
            this.#field_6 = arg0.method_112();
        } else if (arg1 === 4) {
            this.#field_8 = arg0.method_112() / 256;
        } else if (arg1 === 5) {
            this.#field_15 = arg0.method_112() / 256;
        } else if (arg1 === 6) {
            this.#field_19 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_20 = arg0.method_112();
            this.#field_21 = arg0.method_112();
        } else if (arg1 === 8) {
            this.#field_22 = arg0.method_112();
        } else if (arg1 === 9) {
            this.#field_13 = arg0.method_112();
        } else if (arg1 === 10) {
            this.#field_14 = arg0.method_112() / 256;
        } else if (arg1 === 11) {
            this.#field_24 = arg0.method_112();
        } else if (arg1 === 12) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_25 = arg0.method_112();
        } else if (arg1 === 14) {
            this.#field_28 = arg0.method_112();
        } else if (arg1 === 15) {
            this.#field_29 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_23 = arg0.method_112();
        } else if (arg1 === 17) {
            this.#field_26 = arg0.method_112();
        } else if (arg1 === 18) {
            this.#field_16 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_17 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_18 = arg0.method_112() / 256;
        } else if (arg1 === 21) {
            this.#field_9 = arg0.method_112();
        } else if (arg1 === 22) {
            this.#field_10 = arg0.method_112();
        } else if (arg1 === 23) {
            this.#field_11 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_12 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_31 = arg0.method_112() / 256;
        } else if (arg1 === 26) {
            this.#field_32 = [arg0.method_112() / 256, arg0.method_112() / 256, arg0.method_112() / 256];
        } else if (arg1 === 27) {
            this.#field_33 = arg0.method_112();
        } else if (arg1 === 28) {
            this.#field_30 = arg0.method_163();
        } else if (arg1 === 29) {
            this.#field_4 = arg0.method_112();
        } else if (arg1 === 30) {
            this.#field_7 = arg0.method_112();
        }
    }
}
