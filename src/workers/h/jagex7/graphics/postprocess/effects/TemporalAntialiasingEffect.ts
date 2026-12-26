import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4_ } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 855 obf: h.exk.a
// 855 obf: h.exk
export class TemporalAntialiasingEffect extends Effect {
    // 855 obf: h._rpz
    readonly method_6626: (arg0: boolean) => void;

    // 855 obf: h._rqa
    readonly method_6627: (
        arg0: {
            // 855 obf: h.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 855 obf: h._bfc
    readonly mainLogic: (arg0: number) => void;

    // 855 obf: h._efk
    override readonly enableInner: () => void;

    // 855 obf: h._efm
    override readonly disableInner: () => void;

    // 855 obf: h._cjr
    override readonly clearInner: () => void;

    // 855 obf: h._cjs
    readonly method_6560: () => void;

    // 855 obf: h._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 855 obf: h.exk.<init>
    constructor(arg0: {
        // 855 obf: h._bi
        field_8698: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_6564: () => void;
            disableDepth: () => void;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_8698 === undefined) {
            throw new Error('2875 ');
        }

        let method_8191: (
            arg0: {
                // 855 obf: h._gej
                field_8790: number[];
                // 855 obf: h._gem
                field_8851: number[];
                // 855 obf: h._gel
                field_8852: number;
                // 855 obf: h._geo
                field_8853: number[];
                // 855 obf: h._gen
                field_8854: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_8192: (
            arg0: {
                // 855 obf: h._gej
                field_8790: number[];
                // 855 obf: h._gem
                field_8851: number[];
                // 855 obf: h._gel
                field_8852: number;
                // 855 obf: h._geo
                field_8853: number[];
                // 855 obf: h._gen
                field_8854: number;
            },
            arg1: number
        ) => boolean;
        let method_8194: (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]) => void;

        let var5: typeof arg0.field_8698;
        let var6 = 0;
        super({ field_8840: EffectId.field_8720 });
        var5 = arg0.field_8698;

        const var7 = [1];
        const var8 = {
            field_8790: var7,
            field_8852: -1,
            field_8851: var7,
            field_8854: -1,
            field_8853: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        let var15: Texture2D | null = null;
        let var16 = true;
        this.method_6626 = (arg0: boolean): void => {
            var16 = arg0;
        };

        this.method_6627 = (arg0, arg1: number): void => {
            method_8191(var8, arg0.slice(0), arg1);
        };

        method_8191 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8790 = arg1;
            } else {
                arg0.field_8851 = arg0.field_8790.slice(0);
                arg0.field_8852 = var6;
                arg0.field_8853 = arg1;
                arg0.field_8854 = var6 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
            method_8192(var8, var6);
        };

        method_8192 = (arg0, arg1: number) => {
            if (arg0.field_8854 >= arg1) {
                const var1 = (arg1 - arg0.field_8852) / (arg0.field_8854 - arg0.field_8852);
                for (let var2 = 0; var2 < arg0.field_8851.length; var2++) {
                    arg0.field_8790[var2] = arg0.field_8851[var2] + var1 * (arg0.field_8853[var2] - arg0.field_8851[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            var9 = var10 = -1;
            if (var15 !== null) {
                var15.decRefCount();
                var15 = null;
            }
            if (var14 !== undefined) {
                var14.method_6563();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_6560 = (): void => {};

        const method_8193 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var9 !== var1 || var10 !== var2) {
                var9 = var1;
                var10 = var2;
                var11[0] = 1 / var9;
                var11[1] = 1 / var10;
                var12 = mat4_.ortho(0, var9, 0, var10, 0.1, 5e3, var12);
            }
        };

        this.perform = (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            let var3_2: number;
            let var4: number;
            if (arg1 !== null) {
                var3_2 = var1;
                var4 = var2;
            } else {
                var3_2 = arg3[2];
                var4 = arg3[3];
            }
            method_8193(var1, var2);
            var5.enableDepth();
            const var5_2 = ShaderManager.getShader(ShaderType.field_8720.id, undefined);
            ShaderManager.bindShader(var5_2, true);
            const var6 = var5.bindTexture(TextureUnits.field_8694, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var5_2.method_6512(ShaderElement.uColorTexture.id)!, var6);
            if (var15 === null) {
                var15 = arg0;
                var15.incRefCount();
            }
            const var7 = var5.bindTexture(TextureUnits.field_8695, var15.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var5_2.method_6512(ShaderElement.uWobbleTexture.id)!, var7);
            if (var15 !== null) {
                var15.decRefCount();
            }
            var15 = arg0;
            if (var15 !== null) {
                var15.incRefCount();
            }
            var5.gl.uniform2f(var5_2.method_6512(ShaderElement.field_8621.id)!, var1, var2);
            var5.gl.uniform2f(var5_2.method_6512(ShaderElement.field_8622.id)!, var3_2, var4);
            var5.gl.uniform1f(var5_2.method_6512(ShaderElement.field_8623.id)!, var16 ? 1 : -1);
            let var8 = 0.35;
            if (!var16) {
                var8 = 1 - var8;
            }
            var5.gl.uniform1f(var5_2.method_6512(ShaderElement.field_8624.id)!, var8);
            (
                method_8194 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_8194
            )(var5_2, arg1, var12, arg2, arg3);
            var5.method_6564();
            var5.disableDepth();
        };

        method_8194 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
            var5.bindOnscreenFramebuffer(arg1);
            const var1 = var5.getCanvasWidth();
            const var2 = var5.getCanvasHeight();
            var5.setViewport(0, 0, var1, var2);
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
                    (var14.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var14.set)(
                        arg4[0],
                        arg4[1],
                        arg4[2],
                        arg4[3]
                    );
                }
                arg2 = mat4_.ortho(0, var1, 0, var2, 0.1, 5e3, var13);
            } else {
                (var14.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var14.set)(0, 0, var9, var10);
            }
            var5.setBlendState(false);
            var14.bind();
            var5.gl.uniformMatrix4fv(arg0.method_6512(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
