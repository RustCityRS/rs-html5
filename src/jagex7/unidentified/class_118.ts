import type { Packet } from '../bytepacking/Packet';
// 831 obf: bootstrap.si
export class class_118 {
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

    // 831 obf: bootstrap.si.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('825 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_30 = [0, 0, 0];
    }

    // 831 obf: bootstrap.si._uzu
    method_2027(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.si._uzv
    method_2028(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.si._uzx
    method_2029(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.si._uzy
    method_2030(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.si._uzz
    method_2031(): number {
        return this.#field_7;
    }

    // 831 obf: bootstrap.si._vaa
    method_2032(): number {
        return this.#field_8;
    }

    // 831 obf: bootstrap.si._vac
    method_2033(): number {
        return this.#field_9;
    }

    // 831 obf: bootstrap.si._vad
    method_2034(): number {
        return this.#field_10;
    }

    // 831 obf: bootstrap.si._vaf
    method_2035(): number {
        return this.#field_11;
    }

    // 831 obf: bootstrap.si._vah
    method_2036(): number {
        return this.#field_12;
    }

    // 831 obf: bootstrap.si._vai
    method_2037(): number {
        return this.#field_13;
    }

    // 831 obf: bootstrap.si._vak
    method_2038(): number {
        return this.#field_14;
    }

    // 831 obf: bootstrap.si._vam
    method_2039(): number {
        return this.#field_15;
    }

    // 831 obf: bootstrap.si._vao
    method_2040(): number {
        return this.#field_16;
    }

    // 831 obf: bootstrap.si._vaq
    method_2041(): number {
        return this.#field_17;
    }

    // 831 obf: bootstrap.si._vas
    method_2042(): number {
        return this.#field_18;
    }

    // 831 obf: bootstrap.si._vat
    method_2043(): number {
        return this.#field_19;
    }

    // 831 obf: bootstrap.si._vav
    method_2044(): number {
        return this.#field_20;
    }

    // 831 obf: bootstrap.si._vax
    method_2045(): number {
        return this.#field_21;
    }

    // 831 obf: bootstrap.si._vaz
    method_2046(): number {
        return this.#field_22;
    }

    // 831 obf: bootstrap.si._vbb
    method_2047(): number {
        return this.#field_23;
    }

    // 831 obf: bootstrap.si._vbc
    method_2048(): number {
        return this.#field_24;
    }

    // 831 obf: bootstrap.si._vbd
    method_2049(): number {
        return this.#field_25;
    }

    // 831 obf: bootstrap.si._vbe
    method_2050(): number {
        return this.#field_26;
    }

    // 831 obf: bootstrap.si._vbf
    method_2051(): number {
        return this.#field_27;
    }

    // 831 obf: bootstrap.si._vbh
    method_2052(): number {
        return this.#field_28;
    }

    // 831 obf: bootstrap.si._vbi
    method_2053(): number {
        return this.#field_29;
    }

    // 831 obf: bootstrap.si._dfo
    method_714(): number[] {
        return this.#field_30;
    }

    // 831 obf: bootstrap.si._vbk
    method_2054(): number {
        return this.#field_31;
    }

    // 831 obf: bootstrap.si._bdo
    serialize(): {
        myID: number;
        field_2490: number;
        field_2491: number;
        field_2492: number;
        field_2493: number;
        field_2494: number;
        field_2495: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_2496: number;
        field_2497: number;
        field_2498: number;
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
            field_2490: this.#field_3,
            field_2491: this.#field_4,
            field_2492: this.#field_5,
            field_2493: this.#field_6,
            field_2494: this.#field_7,
            field_2495: this.#field_11,
            foamMaterialScale: this.#field_12,
            reflectionStrength: this.#field_13,
            secondaryNormalStrength: this.#field_14,
            normalStrength: this.#field_15,
            fresnelBias: this.#field_16,
            field_2496: this.#field_17,
            field_2497: this.#field_18,
            field_2498: this.#field_19,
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

    // 831 obf: bootstrap.si.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('826 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7837(arg0, var1);
        }
    }

    #method_7837(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_226();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_226() / 256;
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_226();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.method_226() / 256;
        } else if (arg1 === 5) {
            this.#field_13 = arg0.method_226() / 256;
        } else if (arg1 === 6) {
            this.#field_17 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_18 = arg0.method_226();
            this.#field_19 = arg0.method_226();
        } else if (arg1 === 8) {
            this.#field_20 = arg0.method_226();
        } else if (arg1 === 9) {
            this.#field_11 = arg0.method_226();
        } else if (arg1 === 10) {
            this.#field_12 = arg0.method_226() / 256;
        } else if (arg1 === 11) {
            this.#field_22 = arg0.method_226();
        } else if (arg1 === 12) {
            this.#field_25 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_23 = arg0.method_226();
        } else if (arg1 === 14) {
            this.#field_26 = arg0.method_226();
        } else if (arg1 === 15) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_21 = arg0.method_226();
        } else if (arg1 === 17) {
            this.#field_24 = arg0.method_226();
        } else if (arg1 === 18) {
            this.#field_14 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_15 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_16 = arg0.method_226() / 256;
        } else if (arg1 === 21) {
            this.#field_7 = arg0.method_226();
        } else if (arg1 === 22) {
            this.#field_8 = arg0.method_226();
        } else if (arg1 === 23) {
            this.#field_9 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_10 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_29 = arg0.method_226() / 256;
        } else if (arg1 === 26) {
            this.#field_30 = [arg0.method_226() / 256, arg0.method_226() / 256, arg0.method_226() / 256];
        } else if (arg1 === 27) {
            this.#field_31 = arg0.method_226();
        } else if (arg1 === 28) {
            this.#field_28 = arg0.method_227();
        }
    }
}
