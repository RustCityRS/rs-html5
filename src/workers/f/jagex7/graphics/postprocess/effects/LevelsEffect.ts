import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4_ } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 855 obf: f.dtk.a
// 855 obf: f.dtk
export class LevelsEffect extends Effect {
    // 855 obf: f._sri
    readonly method_5662: (
        arg0: {
            // 855 obf: f.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 855 obf: f._bfc
    readonly mainLogic: (arg0: number) => void;

    // 855 obf: f._efk
    override readonly enableInner: () => void;

    // 855 obf: f._efm
    override readonly disableInner: () => void;

    // 855 obf: f._cjr
    override readonly clearInner: () => void;

    // 855 obf: f._cjs
    readonly method_5533: () => void;

    // 855 obf: f._goe
    override readonly method_5513: () => boolean;

    // 855 obf: f._cju
    readonly perform: (arg0: Texture2D, arg1: unknown, arg2?: number[], arg3?: number[]) => void;

    // 855 obf: f.dtk.<init>
    constructor(arg0: {
        // 855 obf: f._bi
        field_7374: {
            enableDepth: () => void;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
            bindOnscreenFramebuffer: (arg0: unknown) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            setBlendState: (arg0: boolean) => void;
            disableDepth: () => void;
        };
    }) {
        if (arg0.field_7374 === undefined) {
            throw new Error('2222 ');
        }

        let method_8078: (
            arg0: {
                // 855 obf: f._gej
                field_7379: number[];
                // 855 obf: f._gem
                field_7495: number[];
                // 855 obf: f._gel
                field_7496: number;
                // 855 obf: f._geo
                field_7497: number[];
                // 855 obf: f._gen
                field_7498: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_8079: (
            arg0: {
                // 855 obf: f._gej
                field_7379: number[];
                // 855 obf: f._gem
                field_7495: number[];
                // 855 obf: f._gel
                field_7496: number;
                // 855 obf: f._geo
                field_7497: number[];
                // 855 obf: f._gen
                field_7498: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof arg0.field_7374;
        let var5 = 0;
        super({ field_7396: EffectId.LEVELS });
        var4 = arg0.field_7374;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_7379: var6,
            field_7496: -1,
            field_7495: var6,
            field_7498: -1,
            field_7497: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_5662 = (arg0, arg1: number): void => {
            method_8078(var7, arg0.slice(0), arg1);
        };

        method_8078 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_7379 = arg1;
            } else {
                arg0.field_7495 = arg0.field_7379.slice(0);
                arg0.field_7496 = var5;
                arg0.field_7497 = arg1;
                arg0.field_7498 = var5 + arg2;
            }
        };

        this.mainLogic = (arg0: number): void => {
            var5 = arg0;
            method_8079(var7, var5);
        };

        method_8079 = (arg0, arg1: number) => {
            if (arg0.field_7498 >= arg1) {
                const var1 = (arg1 - arg0.field_7496) / (arg0.field_7498 - arg0.field_7496);
                for (let var2 = 0; var2 < arg0.field_7495.length; var2++) {
                    arg0.field_7379[var2] = arg0.field_7495[var2] + var1 * (arg0.field_7497[var2] - arg0.field_7495[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.enableInner = (): void => {};

        this.disableInner = (): void => {
            if (var12 !== undefined) {
                var12.method_5511();
                var12 = undefined;
            }
            if (var13 !== undefined) {
                var13.method_5511();
                var13 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_5533 = (): void => {};

        this.method_5513 = (): boolean => {
            const var1 = var7.field_7379;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_8080 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var8 !== var1 || var9 !== var2) {
                var8 = var1;
                var9 = var2;
                var10 = mat4_.ortho(0, var8, 0, var9, 0.1, 5e3, var10);
                if (var12 === undefined) {
                    var12 = new ScreenQuad(var4);
                }
                (var12.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var12.set)(0, 0, var8, var9);
            } else if (var12 === undefined) {
                var12 = new ScreenQuad(var4);
                (var12.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var12.set)(0, 0, var8, var9);
            }
        };

        this.perform = (arg0: Texture2D, arg1: unknown, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_8080(var1, var2);
            var4.enableDepth();
            const var3 = var7.field_7379;
            const var4_2 = ShaderManager.getShader(ShaderType.LEVELS.id, undefined);
            ShaderManager.bindShader(var4_2, true);
            const var5 = var4.bindTexture(TextureUnits.field_7404, arg0.getTextureId(), var4.gl.TEXTURE_2D);
            var4.gl.uniform1i(var4_2.method_5496(ShaderElement.uColorTexture.id)!, var5);
            var4.gl.uniform1f(var4_2.method_5496(ShaderElement.field_7237.id)!, var3[0]);
            var4.gl.uniform4f(var4_2.method_5496(ShaderElement.field_7238.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.setViewport(0, 0, var6, var7_2);
            let var8 = var10;
            if (arg3 !== undefined) {
                if (var13 === undefined) {
                    var13 = new ScreenQuad(var4);
                }
                arg3[1] = var7_2 - (arg3[1] + arg3[3]);

                if (arg2 !== undefined && (arg2[0] !== 0 || arg2[1] !== 0 || arg2[2] !== var1 || arg2[3] !== var2)) {
                    arg2[1] = var2 - (arg2[1] + arg2[3]);
                    const var9 = arg2[0] / var1;
                    const var10_2 = arg2[1] / var2;
                    const var11_2 = (arg2[0] + arg2[2]) / var1;
                    const var12_2 = (arg2[1] + arg2[3]) / var2;
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3], var9, var10_2, var11_2, var12_2);
                } else {
                    (var13.set as ((arg0: number, arg1: number, arg2: number, arg3: number) => void) & typeof var13.set)(
                        arg3[0],
                        arg3[1],
                        arg3[2],
                        arg3[3]
                    );
                }
                var13.bind();
                var8 = mat4_.ortho(0, var6, 0, var7_2, 0.1, 5e3, var11);
            } else {
                var12!.bind();
            }
            var4.setBlendState(false);
            (
                var4.gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var8) => void) &
                    typeof var4.gl.uniformMatrix4fv
            )(var4_2.method_5496(ShaderElement.uProjectionMatrix.id)!, false, var8);
            var4.gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.aVertexPosition.id), 2, var4.gl.FLOAT, false, 16, 0);
            var4.gl.vertexAttribPointer(var4_2.getAttributeLocation(ShaderElement.uTextureAtlas.id), 2, var4.gl.FLOAT, false, 16, 8);
            var4.gl.drawElements(var4.gl.TRIANGLES, 6, var4.gl.UNSIGNED_SHORT, 0);
            var4.disableDepth();
        };
    }
}
