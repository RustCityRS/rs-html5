import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';
import { FXAAQuality } from './FXAAQuality';

// 831 obf: bootstrap.byz.a
// 831 obf: bootstrap.byz
export class FXAAEffect extends Effect {
    // 831 obf: bootstrap._eja
    readonly method_145: (arg0: number) => void;

    // 831 obf: bootstrap._vid
    readonly method_546: (
        arg0: {
            // 831 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap._sg
    readonly method_434: (arg0: number) => void;

    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._dqv
    readonly method_481: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 831 obf: bootstrap.byz.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: typeof RT7Core;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('837 ');
        }

        let method_7578: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7579: (
            arg0: {
                // 831 obf: bootstrap._epk
                field_1014: number[];
                // 831 obf: bootstrap._epo
                field_1098: number[];
                // 831 obf: bootstrap._epm
                field_1099: number;
                // 831 obf: bootstrap._epq
                field_1100: number[];
                // 831 obf: bootstrap._epp
                field_1101: number;
            },
            arg1: number
        ) => boolean;
        let method_7581: (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ) => void;

        let var5: typeof RT7Core;
        let var6 = 0;
        super({ field_934: EffectId.FXAA });
        var5 = arg0.field_936;

        const var7 = [1];
        const var8 = {
            field_1014: var7,
            field_1099: -1,
            field_1098: var7,
            field_1101: -1,
            field_1100: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        const var15 = new EffectList();
        let var16: number = FXAAQuality.LOW;
        this.method_145 = (arg0: number): void => {
            var16 = arg0;
            var15.method_154();
            const selector = var16;
            if (selector === FXAAQuality.LOW) {
            } else if (selector === FXAAQuality.field_891) {
                var15.enable(EffectType.field_688);
            } else if (selector === FXAAQuality.HIGH) {
                var15.enable(EffectType.field_689);
            } else if (selector === FXAAQuality.field_1104) {
                var15.enable(EffectType.field_688);
                var15.enable(EffectType.field_689);
            }
        };

        this.method_546 = (arg0, arg1: number): void => {
            method_7578(var8, arg0.slice(0), arg1);
        };

        method_7578 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_1014 = arg1;
            } else {
                arg0.field_1098 = arg0.field_1014.slice(0);
                arg0.field_1099 = var6;
                arg0.field_1100 = arg1;
                arg0.field_1101 = var6 + arg2;
            }
        };

        this.method_434 = (arg0: number): void => {
            var6 = arg0;
            method_7579(var8, var6);
        };

        method_7579 = (arg0, arg1: number) => {
            if (arg0.field_1101 >= arg1) {
                const var1 = (arg1 - arg0.field_1099) / (arg0.field_1101 - arg0.field_1099);
                for (let var2 = 0; var2 < arg0.field_1098.length; var2++) {
                    arg0.field_1014[var2] = arg0.field_1098[var2] + var1 * (arg0.field_1100[var2] - arg0.field_1098[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_348 = (): void => {};

        this.method_349 = (): void => {
            var9 = var10 = -1;
            if (var14 !== undefined) {
                var14.releaseResources();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_363 = (): void => {};

        const method_7580 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var9 !== var1 || var10 !== var2) {
                var9 = var1;
                var10 = var2;
                var11[0] = 1 / var9;
                var11[1] = 1 / var10;
                var12 = mat4.ortho(0, var9, 0, var10, 0.1, 5e3, var12);
            }
        };

        this.method_481 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7580(var1, var2);
            var5.method_478();
            const var3_2 = ShaderManager.method_394(ShaderType.FXAA.id, var15);
            ShaderManager.method_431(var3_2, true);
            const gl = var5.gl!;
            const var4 = var5.bindTexture(TextureUnits.field_1039, arg0.method_442(), gl.TEXTURE_2D);
            gl.uniform1i(var3_2.method_410(ShaderElement.field_755.id)!, var4);
            gl.uniform2f(var3_2.method_410(ShaderElement.field_737.id)!, var11[0], var11[1]);
            gl.uniform1f(var3_2.method_410(ShaderElement.field_738.id)!, 0.75);
            gl.uniform1f(var3_2.method_410(ShaderElement.field_739.id)!, 0.166);
            gl.uniform1f(var3_2.method_410(ShaderElement.field_740.id)!, 0);
            (
                method_7581 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7581
            )(var3_2, arg1, var12, arg2, arg3);
            var5.method_484();
            var5.method_479();
        };

        method_7581 = (
            arg0: GLProgram,
            arg1: Framebuffer | null,
            arg2: number[] | Float32Array,
            arg3?: number[],
            arg4?: number[]
        ): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.method_452(0, 0, var1, var2);
            if (var14 === undefined) {
                var14 = new ScreenQuad(var5);
            }
            if (arg4 !== undefined) {
                const var3 = var9;
                const var4 = var10;
                arg4[1] = var2 - (arg4[1] + arg4[3]);
                if (arg3 !== undefined && (arg3[0] !== 0 || arg3[1] !== 0 || arg3[2] !== var3 || arg3[3] !== var4)) {
                    arg3[1] = var4 - (arg3[1] + arg3[3]);
                    const var5_2 = arg3[0] / var3;
                    const var6 = arg3[1] / var4;
                    const var7 = (arg3[0] + arg3[2]) / var3;
                    const var8 = (arg3[1] + arg3[3]) / var4;
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3], var5_2, var6, var7, var8);
                } else {
                    var14.set(arg4[0], arg4[1], arg4[2], arg4[3]);
                }
                arg2 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, var13);
            } else {
                var14.set(0, 0, var9, var10);
            }
            var5.setBlendState(false);
            var14.bind();
            const gl = var5.gl!;
            gl.uniformMatrix4fv(arg0.method_410(ShaderElement.field_708.id)!, false, arg2);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_827.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(arg0.method_412(ShaderElement.field_834.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        };
    }
}
