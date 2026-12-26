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

// 831 obf: d.djp.a
// 831 obf: d.djp
export class FXAAEffect extends Effect {
    // 831 obf: d._gco
    readonly method_5610: (arg0: number) => void;

    // 831 obf: d._orq
    readonly method_5611: (
        arg0: {
            // 831 obf: d.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 831 obf: d._bfc
    readonly mainLogic: (arg0: number) => void;

    // 831 obf: d._efk
    override readonly enableInner: () => void;

    // 831 obf: d._efm
    override readonly disableInner: () => void;

    // 831 obf: d._cjr
    override readonly clearInner: () => void;

    // 831 obf: d._cjs
    readonly method_5514: () => void;

    // 831 obf: d._internal_cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2: number[], arg3: number[]) => void;

    // 831 obf: d.djp.<init>
    constructor(arg0: {
        // 831 obf: d._bi
        field_7452: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            method_5506: () => void;
            disableDepth: () => void;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
        };
    }) {
        if (arg0.field_7452 === undefined) {
            throw new Error('2016 ');
        }

        let method_8051: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[];
                // 831 obf: d._gem
                field_7570: number[];
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: number[];
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_8052: (
            arg0: {
                // 831 obf: d._gej
                field_7457: number[];
                // 831 obf: d._gem
                field_7570: number[];
                // 831 obf: d._gel
                field_7571: number;
                // 831 obf: d._geo
                field_7572: number[];
                // 831 obf: d._gen
                field_7573: number;
            },
            arg1: number
        ) => boolean;
        let method_8054: (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]) => void;

        let var5: {
            // 831 obf: d._dkf
            enableDepth: () => void;

            // 831 obf: d.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 831 obf: d.gl
            gl: WebGLRenderingContext;

            // 831 obf: d._dle
            method_5506: () => void;

            // 831 obf: d._dkd
            disableDepth: () => void;

            // 831 obf: d._dld
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 831 obf: d._bff
            getCanvasWidth: () => number;

            // 831 obf: d._bfh
            getCanvasHeight: () => number;

            // 831 obf: d._dkr
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: d._dkc
            setBlendState: (arg0: boolean) => void;
        };
        let var6 = 0;
        super({ field_7473: EffectId.FXAA });
        var5 = arg0.field_7452;

        const var7 = [1];
        const var8 = {
            field_7457: var7,
            field_7571: -1,
            field_7570: var7,
            field_7573: -1,
            field_7572: var7
        };
        let var9 = -1;
        let var10 = -1;
        const var11 = new Float32Array(2);
        let var12: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var13 = null;
        let var14: ScreenQuad | undefined = undefined;
        const var15 = new EffectList();
        let var16: number = FXAAQuality.LOW;
        this.method_5610 = (arg0: number): void => {
            var16 = arg0;
            var15.reset();
            const selector = var16;
            if (selector === FXAAQuality.LOW) {
            } else if (selector === FXAAQuality.MEDIUM) {
                var15.enable(EffectType.field_7271);
            } else if (selector === FXAAQuality.HIGH) {
                var15.enable(EffectType.field_7272);
            } else if (selector === FXAAQuality.ULTRA$0) {
                var15.enable(EffectType.field_7271);
                var15.enable(EffectType.field_7272);
            }
        };

        this.method_5611 = (arg0, arg1: number): void => {
            method_8051(var8, arg0.slice(0), arg1);
        };

        method_8051 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7457 = arg1;
            } else {
                arg0.field_7570 = arg0.field_7457.slice(0);
                arg0.field_7571 = var6;
                arg0.field_7572 = arg1;
                arg0.field_7573 = var6 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var6 = arg0;
            method_8052(var8, var6);
        };

        method_8052 = (arg0, arg1: number) => {
            if (arg0.field_7573 >= arg1) {
                const var1 = (arg1 - arg0.field_7571) / (arg0.field_7573 - arg0.field_7571);
                for (let var2 = 0; var2 < arg0.field_7570.length; var2++) {
                    arg0.field_7457[var2] = arg0.field_7570[var2] + var1 * (arg0.field_7572[var2] - arg0.field_7570[var2]);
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
                var14.method_5492();
                var14 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5514 = (): void => {};

        const method_8053 = (arg0: number, arg1: number): void => {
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
            method_8053(var1, var2);
            var5.enableDepth();
            const var3_2 = ShaderManager.getShader(ShaderType.FXAA.id, var15);
            ShaderManager.bindShader(var3_2, true);
            const var4 = var5.bindTexture(TextureUnits.field_7481, arg0.getTextureId(), var5.gl.TEXTURE_2D);
            var5.gl.uniform1i(var3_2.method_5477(ShaderElement.uColorTexture.id)!, var4);
            var5.gl.uniform2f(var3_2.method_5477(ShaderElement.field_7296.id)!, var11[0], var11[1]);
            var5.gl.uniform1f(var3_2.method_5477(ShaderElement.field_7297.id)!, 0.75);
            var5.gl.uniform1f(var3_2.method_5477(ShaderElement.field_7298.id)!, 0.166);
            var5.gl.uniform1f(var3_2.method_5477(ShaderElement.field_7299.id)!, 0);
            (
                method_8054 as ((arg0: {}, arg1_2: typeof arg1, arg2_2: typeof var12, arg3_2: typeof arg2, arg4: typeof arg3) => void) &
                    typeof method_8054
            )(var3_2, arg1, var12, arg2, arg3);
            var5.method_5506();
            var5.disableDepth();
        };

        method_8054 = (arg0: GLProgram, arg1: unknown, arg2: number[] | Float32Array, arg3?: number[], arg4?: number[]): void => {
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
            var5.gl.uniformMatrix4fv(arg0.method_5477(ShaderElement.uProjectionMatrix.id)!, false, arg2);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var5.gl.FLOAT, false, 16, 0);
            var5.gl.vertexAttribPointer(arg0.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var5.gl.FLOAT, false, 16, 8);
            var5.gl.drawElements(var5.gl.TRIANGLES, 6, var5.gl.UNSIGNED_SHORT, 0);
        };
    }
}
