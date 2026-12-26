import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4_ } from '../../../glMatrix/mat4';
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

// 831 obf: f.eps.a
// 831 obf: f.eps
export class FXAAEffect extends Effect {
    // 831 obf: f._gco
    readonly method_6585: (arg0: number) => void;

    // 831 obf: f._orq
    readonly method_6586: (
        arg0: {
            // 831 obf: f.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 831 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: f._efk
    override readonly enableInner: () => void;

    // 831 obf: f._efm
    override readonly disableInner: () => void;

    // 831 obf: f._cjr
    override readonly clearInner: () => void;

    // 831 obf: f._cjs
    readonly method_6548: () => void;

    // 831 obf: f._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 831 obf: f.eps.<init>
    constructor(arg0: {
        // 831 obf: f._bi
        field_8768: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_6552: () => void;
            disableDepth: () => void;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_8768 === undefined) {
            throw new Error('2740 ');
        }

        let method_8165: (
            arg0: {
                // 831 obf: f._gej
                field_8860: number[];
                // 831 obf: f._gem
                field_8921: number[];
                // 831 obf: f._gel
                field_8922: number;
                // 831 obf: f._geo
                field_8923: number[];
                // 831 obf: f._gen
                field_8924: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_8166: (
            arg0: {
                // 831 obf: f._gej
                field_8860: number[];
                // 831 obf: f._gem
                field_8921: number[];
                // 831 obf: f._gel
                field_8922: number;
                // 831 obf: f._geo
                field_8923: number[];
                // 831 obf: f._gen
                field_8924: number;
            },
            arg1: number
        ) => boolean;
        let method_8168: (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]) => void;

        let var5: {
            // 831 obf: f._dkf
            enableDepth: () => void;

            // 831 obf: f.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 831 obf: f.gl
            gl: WebGLRenderingContext;

            // 831 obf: f._dle
            method_6552: () => void;

            // 831 obf: f._dkd
            disableDepth: () => void;

            // 831 obf: f._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 831 obf: f._bff
            getCanvasWidth: () => number;

            // 831 obf: f._bfh
            getCanvasHeight: () => number;

            // 831 obf: f._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: f._dkc
            setBlendState: (arg0: boolean) => void;
        };
        let var6 = 0;
        super({ field_8910: EffectId.FXAA });
        var5 = arg0.field_8768;

        const var7 = [1];
        const var8 = {
            field_8860: var7,
            field_8922: -1,
            field_8921: var7,
            field_8924: -1,
            field_8923: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        const var15 = new EffectList();
        let var16: number = FXAAQuality.LOW;
        this.method_6585 = (arg0: number): void => {
            var16 = arg0;
            var15.reset();
            const selector = var16;
            if (selector === FXAAQuality.LOW) {
            } else if (selector === FXAAQuality.MEDIUM) {
                var15.enable(EffectType.field_8735);
            } else if (selector === FXAAQuality.HIGH) {
                var15.enable(EffectType.field_8736);
            } else if (selector === FXAAQuality.ULTRA$0) {
                var15.enable(EffectType.field_8735);
                var15.enable(EffectType.field_8736);
            }
        };

        this.method_6586 = (arg0, arg1: number): void => {
            method_8165(var8, arg0.slice(0), arg1);
        };

        method_8165 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_8860 = arg1;
            } else {
                arg0.field_8921 = arg0.field_8860.slice(0);
                arg0.field_8922 = var6;
                arg0.field_8923 = arg1;
                arg0.field_8924 = var6 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
            method_8166(var8, var6);
        };

        method_8166 = (arg0, arg1: number) => {
            if (arg0.field_8924 >= arg1) {
                const var1 = (arg1 - arg0.field_8922) / (arg0.field_8924 - arg0.field_8922);
                for (let var2 = 0; var2 < arg0.field_8921.length; var2++) {
                    arg0.field_8860[var2] = arg0.field_8921[var2] + var1 * (arg0.field_8923[var2] - arg0.field_8921[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            var9 = var10 = -1;
            if (var14 !== undefined) {
                var14.method_6551();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_6548 = (): void => {};

        const method_8167 = (arg0: number, arg1: number): void => {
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
            method_8167(var1, var2);
            var5.enableDepth();
            const var3_2 = ShaderManager.getShader(ShaderType.FXAA.id, var15);
            ShaderManager.bindShader(var3_2, true);
            const var4 = var5.bindTexture(TextureUnits.field_8766, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var3_2.method_6500(ShaderElement.uColorTexture.id)!, var4);
            var5.gl.uniform2f(var3_2.method_6500(ShaderElement.field_8625.id)!, var11[0], var11[1]);
            var5.gl.uniform1f(var3_2.method_6500(ShaderElement.field_8626.id)!, 0.75);
            var5.gl.uniform1f(var3_2.method_6500(ShaderElement.field_8627.id)!, 0.166);
            var5.gl.uniform1f(var3_2.method_6500(ShaderElement.field_8628.id)!, 0);
            (
                method_8168 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_8168
            )(var3_2, arg1, var12, arg2, arg3);
            var5.method_6552();
            var5.disableDepth();
        };

        method_8168 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var5.gl.uniformMatrix4fv(arg0.method_6500(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
