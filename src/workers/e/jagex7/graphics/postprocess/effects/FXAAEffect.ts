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

// 783 obf: e.djp.a
// 783 obf: e.djp
export class FXAAEffect extends Effect {
    // 783 obf: e._gco
    readonly method_5398: (arg0: number) => void;

    // 783 obf: e._orq
    readonly method_5399: (
        arg0: {
            // 783 obf: e.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 783 obf: e._bfc
    readonly mainLogic: (arg0: number) => void;

    // 783 obf: e._internal_efk
    override readonly enableInner: () => void;

    // 783 obf: e._efm
    override readonly disableInner: () => void;

    // 783 obf: e._cjr
    override readonly clearInner: () => void;

    // 783 obf: e._cjs
    readonly method_5302: () => void;

    // 783 obf: e._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 783 obf: e.djp.<init>
    constructor(arg0: {
        // 783 obf: e._bi
        field_7069: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_5294: () => void;
            disableDepth: () => void;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7069 === undefined) {
            throw new Error('2016 ');
        }

        let method_7798: (
            arg0: {
                // 783 obf: e._gej
                field_7074: number[];
                // 783 obf: e._gem
                field_7190: number[];
                // 783 obf: e._gel
                field_7191: number;
                // 783 obf: e._geo
                field_7192: number[];
                // 783 obf: e._gen
                field_7193: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7799: (
            arg0: {
                // 783 obf: e._gej
                field_7074: number[];
                // 783 obf: e._gem
                field_7190: number[];
                // 783 obf: e._gel
                field_7191: number;
                // 783 obf: e._geo
                field_7192: number[];
                // 783 obf: e._gen
                field_7193: number;
            },
            arg1: number
        ) => boolean;
        let method_7801: (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]) => void;

        let var5: {
            // 783 obf: e._dkf
            enableDepth: () => void;

            // 783 obf: e.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 783 obf: e.gl
            gl: WebGLRenderingContext;

            // 783 obf: e._dle
            method_5294: () => void;

            // 783 obf: e._dkd
            disableDepth: () => void;

            // 783 obf: e._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 783 obf: e._bff
            getCanvasWidth: () => number;

            // 783 obf: e._bfh
            getCanvasHeight: () => number;

            // 783 obf: e._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 783 obf: e._dkc
            setBlendState: (arg0: boolean) => void;
        };
        let var6 = 0;
        super({ field_7091: EffectId.FXAA });
        var5 = arg0.field_7069;

        const var7 = [1];
        const var8 = {
            field_7074: var7,
            field_7191: -1,
            field_7190: var7,
            field_7193: -1,
            field_7192: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        const var15 = new EffectList();
        let var16: number = FXAAQuality.LOW;
        this.method_5398 = (arg0: number): void => {
            var16 = arg0;
            var15.reset();
            const selector = var16;
            if (selector === FXAAQuality.LOW) {
            } else if (selector === FXAAQuality.MEDIUM) {
                var15.enable(EffectType.field_6889);
            } else if (selector === FXAAQuality.HIGH) {
                var15.enable(EffectType.field_6890);
            } else if (selector === FXAAQuality.ULTRA$0) {
                var15.enable(EffectType.field_6889);
                var15.enable(EffectType.field_6890);
            }
        };

        this.method_5399 = (arg0, arg1: number): void => {
            method_7798(var8, arg0.slice(0), arg1);
        };

        method_7798 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7074 = arg1;
            } else {
                arg0.field_7190 = arg0.field_7074.slice(0);
                arg0.field_7191 = var6;
                arg0.field_7192 = arg1;
                arg0.field_7193 = var6 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
            method_7799(var8, var6);
        };

        method_7799 = (arg0, arg1: number) => {
            if (arg0.field_7193 >= arg1) {
                const var1 = (arg1 - arg0.field_7191) / (arg0.field_7193 - arg0.field_7191);
                for (let var2 = 0; var2 < arg0.field_7190.length; var2++) {
                    arg0.field_7074[var2] = arg0.field_7190[var2] + var1 * (arg0.field_7192[var2] - arg0.field_7190[var2]);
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
                var14.method_5280();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5302 = (): void => {};

        const method_7800 = (arg0: number, arg1: number): void => {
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
            method_7800(var1, var2);
            var5.enableDepth();
            const var3_2 = ShaderManager.getShader(ShaderType.FXAA.id, var15);
            ShaderManager.bindShader(var3_2, true);
            const var4 = var5.bindTexture(TextureUnits.field_7099, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var3_2.method_5265(ShaderElement.uColorTexture.id)!, var4);
            var5.gl.uniform2f(var3_2.method_5265(ShaderElement.field_6914.id)!, var11[0], var11[1]);
            var5.gl.uniform1f(var3_2.method_5265(ShaderElement.field_6915.id)!, 0.75);
            var5.gl.uniform1f(var3_2.method_5265(ShaderElement.field_6916.id)!, 0.166);
            var5.gl.uniform1f(var3_2.method_5265(ShaderElement.field_6917.id)!, 0);
            (
                method_7801 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_7801
            )(var3_2, arg1, var12, arg2, arg3);
            var5.method_5294();
            var5.disableDepth();
        };

        method_7801 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var5.gl.uniformMatrix4fv(arg0.method_5265(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
