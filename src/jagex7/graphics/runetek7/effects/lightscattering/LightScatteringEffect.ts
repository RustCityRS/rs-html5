import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 855 obf: bootstrap.wn.a
// 855 obf: bootstrap.wn
export class LightScatteringEffect extends Effect {
    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._evk
    readonly method_499: (arg0: Float32Array) => void;

    // 855 obf: bootstrap._evl
    readonly method_500: (arg0: number) => void;

    // 855 obf: bootstrap._evn
    readonly method_501: (arg0: number) => void;

    // 855 obf: bootstrap._evp
    readonly method_502: (arg0: number) => void;

    // 855 obf: bootstrap._evr
    readonly method_503: (arg0: number) => void;

    // 855 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 855 obf: bootstrap.wn.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('942 ');
        }

        let var2: GLProgram | null = null;
        super({ field_662: EffectId.field_650 });
        const var3: unknown = arg0.field_129;

        const var4 = new Float32Array([0.4, 0.6588, 0.747]);
        let var5 = var4;
        const var6 = 1.5;
        let var7 = var6;
        const var8 = 0.3;
        let var9 = var8;
        const var10 = 8e-4;
        let var11 = var10;
        const var12 = 1e-4;
        let var13 = var12;
        let var14 = false;
        const var15 = new Float32Array(4);
        const var16 = new Float32Array(3);
        const var17 = new Float32Array(3);
        const var18 = new Float32Array(3);
        const var19 = new Float32Array(4);
        this.method_371 = (): void => {
            var14 = false;
        };

        this.method_372 = (): void => {
            var14 = false;
        };

        this.clearInner = (): void => {
            this.method_499(var4);
            this.method_500(var6);
            this.method_501(var8);
            this.method_502(var10);
            this.method_503(var12);
            var2 = null;
        };

        this.method_441 = (): void => {
            var14 = false;
            var2 = null;
        };

        this.method_499 = (arg0: Float32Array): void => {
            if (var5 != arg0) {
                var5 = arg0 as Float32Array<ArrayBuffer>;
                var14 = false;
            }
        };

        this.method_500 = (arg0: number): void => {
            if (var7 != arg0) {
                var7 = arg0;
                var14 = false;
            }
        };

        this.method_501 = (arg0: number): void => {
            if (var9 !== arg0) {
                var9 = arg0;
                var14 = false;
            }
        };

        this.method_502 = (arg0: number): void => {
            if (var11 !== arg0) {
                var11 = Math.max(0, arg0);
                var14 = false;
            }
        };

        this.method_503 = (arg0: number): void => {
            if (var13 !== arg0) {
                var13 = Math.max(0, arg0);
                var14 = false;
            }
        };

        this.bind = (arg0: GLProgram): void => {
            if (this.isEnabled() && var2 !== arg0) {
                const var1_2 = Math.max(0, var11 / 256);
                const var2_2 = Math.max(0, var13 / 256);
                const var3 = var1_2 + var2_2;
                const var4 = 1 / var3;
                const var5_2 = var1_2 * ((3 / (16 * Math.PI)) * var4);
                const var6 = var2_2 * ((1 / (4 * Math.PI)) * var4);
                var15[0] = var5[0];
                var15[1] = var5[1];
                var15[2] = var5[2];
                var15[3] = var7;
                arg0.method_413(ShaderElement.field_211, var15);
                var16[0] = var5_2;
                var16[1] = var5_2;
                var16[2] = var5_2;
                arg0.method_413(ShaderElement.field_212, var16);
                var17[0] = var6;
                var17[1] = var6;
                var17[2] = var6;
                arg0.method_413(ShaderElement.field_213, var17);
                var18[0] = var3;
                var18[1] = var3;
                var18[2] = var3;
                arg0.method_413(ShaderElement.field_214, var18);
                var19[0] = var9;
                var19[1] = 1 - var9 * var9;
                var19[2] = 1 + var9 * var9;
                var19[3] = 2 * var9;
                arg0.method_413(ShaderElement.field_215, var19);
                var2 = arg0;
            }
        };
    }
}
