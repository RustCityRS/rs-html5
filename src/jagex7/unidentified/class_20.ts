import type { Packet } from '../bytepacking/Packet';
// 822 obf: bootstrap.bfs
export class class_20 {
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

    // 822 obf: bootstrap.bfs.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1563 ');
        }
        this.#field_1 = arg0.myID;
        this.#field_30 = [0, 0, 0];
    }

    // 822 obf: bootstrap.bfs._upc
    method_3423(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bfs._upe
    method_3424(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bfs._upf
    method_3425(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bfs._uph
    method_3426(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bfs._upj
    method_3427(): number {
        return this.#field_7;
    }

    // 822 obf: bootstrap.bfs._upl
    method_3428(): number {
        return this.#field_8;
    }

    // 822 obf: bootstrap.bfs._upn
    method_3429(): number {
        return this.#field_9;
    }

    // 822 obf: bootstrap.bfs._upo
    method_3430(): number {
        return this.#field_10;
    }

    // 822 obf: bootstrap.bfs._upp
    method_3431(): number {
        return this.#field_11;
    }

    // 822 obf: bootstrap.bfs._upr
    method_3432(): number {
        return this.#field_12;
    }

    // 822 obf: bootstrap.bfs._upt
    method_3433(): number {
        return this.#field_13;
    }

    // 822 obf: bootstrap.bfs._upv
    method_3434(): number {
        return this.#field_14;
    }

    // 822 obf: bootstrap.bfs._upw
    method_3435(): number {
        return this.#field_15;
    }

    // 822 obf: bootstrap.bfs._uqa
    method_3436(): number {
        return this.#field_16;
    }

    // 822 obf: bootstrap.bfs._uqc
    method_3437(): number {
        return this.#field_17;
    }

    // 822 obf: bootstrap.bfs._uqd
    method_3438(): number {
        return this.#field_18;
    }

    // 822 obf: bootstrap.bfs._uqe
    method_3439(): number {
        return this.#field_19;
    }

    // 822 obf: bootstrap.bfs._uqg
    method_3440(): number {
        return this.#field_20;
    }

    // 822 obf: bootstrap.bfs._uqi
    method_3441(): number {
        return this.#field_21;
    }

    // 822 obf: bootstrap.bfs._uqk
    method_3442(): number {
        return this.#field_22;
    }

    // 822 obf: bootstrap.bfs._uqm
    method_3443(): number {
        return this.#field_23;
    }

    // 822 obf: bootstrap.bfs._uqo
    method_3444(): number {
        return this.#field_24;
    }

    // 822 obf: bootstrap.bfs._uqq
    method_3445(): number {
        return this.#field_25;
    }

    // 822 obf: bootstrap.bfs._uqs
    method_3446(): number {
        return this.#field_26;
    }

    // 822 obf: bootstrap.bfs._uqu
    method_3447(): number {
        return this.#field_27;
    }

    // 822 obf: bootstrap.bfs._uqv
    method_3448(): number {
        return this.#field_28;
    }

    // 822 obf: bootstrap.bfs._uqx
    method_3449(): number {
        return this.#field_29;
    }

    // 822 obf: bootstrap.bfs._dfq
    method_84(): number[] {
        return this.#field_30;
    }

    // 822 obf: bootstrap.bfs._uqz
    method_3450(): number {
        return this.#field_31;
    }

    // 822 obf: bootstrap.bfs._bdd
    serialize(): {
        myID: number;
        field_3512: number;
        field_3513: number;
        field_3514: number;
        field_3515: number;
        field_3516: number;
        field_3517: number;
        foamMaterialScale: number;
        reflectionStrength: number;
        secondaryNormalStrength: number;
        normalStrength: number;
        fresnelBias: number;
        field_3518: number;
        field_3519: number;
        field_3520: number;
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
            field_3512: this.#field_3,
            field_3513: this.#field_4,
            field_3514: this.#field_5,
            field_3515: this.#field_6,
            field_3516: this.#field_7,
            field_3517: this.#field_11,
            foamMaterialScale: this.#field_12,
            reflectionStrength: this.#field_13,
            secondaryNormalStrength: this.#field_14,
            normalStrength: this.#field_15,
            fresnelBias: this.#field_16,
            field_3518: this.#field_17,
            field_3519: this.#field_18,
            field_3520: this.#field_19,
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

    // 822 obf: bootstrap.bfs.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1564 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7903(arg0, var1);
        }
    }

    #method_7903(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.#field_3 = arg0.method_116();
        } else if (arg1 === 2) {
            this.#field_4 = arg0.method_116() / 256;
        } else if (arg1 === 3) {
            this.#field_5 = arg0.method_116();
        } else if (arg1 === 4) {
            this.#field_6 = arg0.method_116() / 256;
        } else if (arg1 === 5) {
            this.#field_13 = arg0.method_116() / 256;
        } else if (arg1 === 6) {
            this.#field_17 = arg0.g3();
        } else if (arg1 === 7) {
            this.#field_18 = arg0.method_116();
            this.#field_19 = arg0.method_116();
        } else if (arg1 === 8) {
            this.#field_20 = arg0.method_116();
        } else if (arg1 === 9) {
            this.#field_11 = arg0.method_116();
        } else if (arg1 === 10) {
            this.#field_12 = arg0.method_116() / 256;
        } else if (arg1 === 11) {
            this.#field_22 = arg0.method_116();
        } else if (arg1 === 12) {
            this.#field_25 = arg0.g4();
        } else if (arg1 === 13) {
            this.#field_23 = arg0.method_116();
        } else if (arg1 === 14) {
            this.#field_26 = arg0.method_116();
        } else if (arg1 === 15) {
            this.#field_27 = arg0.g4();
        } else if (arg1 === 16) {
            this.#field_21 = arg0.method_116();
        } else if (arg1 === 17) {
            this.#field_24 = arg0.method_116();
        } else if (arg1 === 18) {
            this.#field_14 = arg0.g1() / 32;
        } else if (arg1 === 19) {
            this.#field_15 = arg0.g1() / 32;
        } else if (arg1 === 20) {
            this.#field_16 = arg0.method_116() / 256;
        } else if (arg1 === 21) {
            this.#field_7 = arg0.method_116();
        } else if (arg1 === 22) {
            this.#field_8 = arg0.method_116();
        } else if (arg1 === 23) {
            this.#field_9 = arg0.g1();
        } else if (arg1 === 24) {
            this.#field_10 = arg0.g1() / 100;
        } else if (arg1 === 25) {
            this.#field_29 = arg0.method_116() / 256;
        } else if (arg1 === 26) {
            this.#field_30 = [arg0.method_116() / 256, arg0.method_116() / 256, arg0.method_116() / 256];
        } else if (arg1 === 27) {
            this.#field_31 = arg0.method_116();
        } else if (arg1 === 28) {
            this.#field_28 = arg0.method_572();
        }
    }
}
