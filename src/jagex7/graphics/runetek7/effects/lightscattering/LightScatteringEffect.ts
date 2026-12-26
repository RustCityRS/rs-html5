import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';

// 783 obf: bootstrap.xo.b
// 783 obf: bootstrap.xo
export class LightScatteringEffect extends Effect {
    // 783 obf: bootstrap._dnh
    override readonly method_699: () => void;

    // 783 obf: bootstrap._dnj
    override readonly method_700: () => void;

    // 783 obf: bootstrap._cxk
    override readonly clearInner: () => void;

    // 783 obf: bootstrap._cxl
    readonly method_722: () => void;

    // 783 obf: bootstrap._etx
    readonly method_951: (arg0: Float32Array) => void;

    // 783 obf: bootstrap._ety
    readonly method_952: (arg0: number) => void;

    // 783 obf: bootstrap._etz
    readonly method_953: (arg0: number) => void;

    // 783 obf: bootstrap._eub
    readonly method_954: (arg0: number) => void;

    // 783 obf: bootstrap._euc
    readonly method_955: (arg0: number) => void;

    // 783 obf: bootstrap.bind
    readonly bind: (arg0: GLProgram) => void;

    // 783 obf: bootstrap.xo.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
    }) {
        if (arg0.field_159 === undefined) {
            throw new Error('1047 ');
        }

        let var2: GLProgram | null = null;
        super({ field_916: EffectId.field_382 });
        const var3: unknown = arg0.field_159;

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
        this.method_699 = (): void => {
            var14 = false;
        };

        this.method_700 = (): void => {
            var14 = false;
        };

        this.clearInner = (): void => {
            this.method_951(var4);
            this.method_952(var6);
            this.method_953(var8);
            this.method_954(var10);
            this.method_955(var12);
            var2 = null;
        };

        this.method_722 = (): void => {
            var14 = false;
            var2 = null;
        };

        this.method_951 = (arg0: Float32Array): void => {
            if (var5 != arg0) {
                var5 = arg0 as Float32Array<ArrayBuffer>;
                var14 = false;
            }
        };

        this.method_952 = (arg0: number): void => {
            if (var7 != arg0) {
                var7 = arg0;
                var14 = false;
            }
        };

        this.method_953 = (arg0: number): void => {
            if (var9 !== arg0) {
                var9 = arg0;
                var14 = false;
            }
        };

        this.method_954 = (arg0: number): void => {
            if (var11 !== arg0) {
                var11 = Math.max(0, arg0);
                var14 = false;
            }
        };

        this.method_955 = (arg0: number): void => {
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
                arg0.method_664(ShaderElement.field_269, var15);
                var16[0] = var5_2;
                var16[1] = var5_2;
                var16[2] = var5_2;
                arg0.method_664(ShaderElement.field_270, var16);
                var17[0] = var6;
                var17[1] = var6;
                var17[2] = var6;
                arg0.method_664(ShaderElement.field_271, var17);
                var18[0] = var3;
                var18[1] = var3;
                var18[2] = var3;
                arg0.method_664(ShaderElement.field_272, var18);
                var19[0] = var9;
                var19[1] = 1 - var9 * var9;
                var19[2] = 1 + var9 * var9;
                var19[3] = 2 * var9;
                arg0.method_664(ShaderElement.field_273, var19);
                var2 = arg0;
            }
        };
    }
}
