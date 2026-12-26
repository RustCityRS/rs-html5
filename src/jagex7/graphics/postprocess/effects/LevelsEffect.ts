import type { RT7Core } from '../../runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { mat4 } from '../../../glMatrix/mat4';
import { Effect } from '../../runetek7/effects/Effect';
import { EffectId } from '../../runetek7/effects/EffectId';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShaderManager } from '../../runetek7/materials/shaders/ShaderManager';
import { ShaderType } from '../../runetek7/materials/shaders/ShaderType';
import { TextureUnits } from '../../runetek7/materials/textures/TextureUnits';
import { ScreenQuad } from '../../runetek7/renderer/ScreenQuad';

// 789 obf: bootstrap.tq.a
// 789 obf: bootstrap.tq
export class LevelsEffect extends Effect {
    // 789 obf: bootstrap._wre
    readonly method_584: (
        arg0: {
            // 789 obf: bootstrap.slice
            slice: (arg0: number) => number[];
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap._rm
    readonly method_142: (arg0: number) => void;

    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._emw
    override readonly method_454: () => boolean;

    // 789 obf: bootstrap._dpj
    readonly method_516: (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]) => void;

    // 789 obf: bootstrap.tq.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: typeof RT7Core;
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('1359 ');
        }

        let method_7456: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: number[];
                // 789 obf: bootstrap._emh
                field_709: number[];
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emk
                field_711: number[];
                // 789 obf: bootstrap._emi
                field_712: number;
            },
            arg1: number[],
            arg2: number
        ) => void;
        let method_7457: (
            arg0: {
                // 789 obf: bootstrap._emf
                field_698: number[];
                // 789 obf: bootstrap._emh
                field_709: number[];
                // 789 obf: bootstrap._emg
                field_710: number;
                // 789 obf: bootstrap._emk
                field_711: number[];
                // 789 obf: bootstrap._emi
                field_712: number;
            },
            arg1: number
        ) => boolean;

        let var4: typeof RT7Core;
        let var5 = 0;
        super({ field_628: EffectId.field_98 });
        var4 = arg0.field_259;

        const var6 = [1, 0, 1, 0, 1];
        const var7 = {
            field_698: var6,
            field_710: -1,
            field_709: var6,
            field_712: -1,
            field_711: var6
        };
        let var8 = -1;
        let var9 = -1;
        let var10: number[] | Float32Array<ArrayBufferLike> | null = null;
        const var11 = null;
        let var12: ScreenQuad | undefined = undefined;
        let var13: ScreenQuad | undefined = undefined;
        this.method_584 = (arg0, arg1: number): void => {
            method_7456(var7, arg0.slice(0), arg1);
        };

        method_7456 = (arg0, arg1: number[], arg2: number): void => {
            if (arg2 < 1) {
                arg0.field_698 = arg1;
            } else {
                arg0.field_709 = arg0.field_698.slice(0);
                arg0.field_710 = var5;
                arg0.field_711 = arg1;
                arg0.field_712 = var5 + arg2;
            }
        };

        this.method_142 = (arg0: number): void => {
            var5 = arg0;
            method_7457(var7, var5);
        };

        method_7457 = (arg0, arg1: number) => {
            if (arg0.field_712 >= arg1) {
                const var1 = (arg1 - arg0.field_710) / (arg0.field_712 - arg0.field_710);
                for (let var2 = 0; var2 < arg0.field_709.length; var2++) {
                    arg0.field_698[var2] = arg0.field_709[var2] + var1 * (arg0.field_711[var2] - arg0.field_709[var2]);
                }
                return true;
            } else {
                return false;
            }
        };

        this.method_451 = (): void => {};

        this.method_452 = (): void => {
            if (var12 !== undefined) {
                var12.releaseResources();
                var12 = undefined;
            }
            if (var13 !== undefined) {
                var13.releaseResources();
                var13 = undefined;
            }
        };

        this.clearInner = (): void => {};

        this.method_515 = (): void => {};

        this.method_454 = (): boolean => {
            const var1 = var7.field_698;
            for (let var2 = 0; var2 < var6.length; var2++) {
                if (var1[var2] !== var6[var2]) {
                    return false;
                }
            }
            return true;
        };

        const method_7458 = (arg0: number, arg1: number): void => {
            const var1 = arg0;
            const var2 = arg1;
            if (var8 !== var1 || var9 !== var2) {
                var8 = var1;
                var9 = var2;
                var10 = mat4.ortho(0, var8, 0, var9, 0.1, 5e3, var10);
                if (var12 === undefined) {
                    var12 = new ScreenQuad(var4);
                }
                var12.set(0, 0, var8, var9);
            } else if (var12 === undefined) {
                var12 = new ScreenQuad(var4);
                var12.set(0, 0, var8, var9);
            }
        };

        this.method_516 = (arg0: Texture2D, arg1: Framebuffer | null, arg2?: number[], arg3?: number[]): void => {
            const var1 = arg0.getWidth();
            const var2 = arg0.getHeight();
            method_7458(var1, var2);
            var4.method_510();
            const var3 = var7.field_698;
            const var4_2 = ShaderManager.getShader(ShaderType.field_98.id, undefined);
            ShaderManager.method_507(var4_2, true);
            const gl = var4.gl!;
            const var5 = var4.bindTexture(TextureUnits.field_252, arg0.method_178(), gl.TEXTURE_2D);
            gl.uniform1i(var4_2.method_488(ShaderElement.field_387.id)!, var5);
            gl.uniform1f(var4_2.method_488(ShaderElement.field_393.id)!, var3[0]);
            gl.uniform4f(var4_2.method_488(ShaderElement.field_394.id)!, var3[1], var3[2], var3[3], var3[4]);
            var4.bindOnscreenFramebuffer(arg1);
            const var6 = var4.getCanvasWidth();
            const var7_2 = var4.getCanvasHeight();
            var4.method_248(0, 0, var6, var7_2);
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
                    var13.set(arg3[0], arg3[1], arg3[2], arg3[3]);
                }
                var13.bind();
                var8 = mat4.ortho(0, var6, 0, var7_2, 0.1, 5e3, var11);
            } else {
                var12!.bind();
            }
            var4.setBlendState(false);
            (gl.uniformMatrix4fv as ((arg0: WebGLUniformLocation, arg1: boolean, arg2: typeof var8) => void) & typeof gl.uniformMatrix4fv)(
                var4_2.method_488(ShaderElement.field_340.id)!,
                false,
                var8
            );
            gl.vertexAttribPointer(var4_2.method_490(ShaderElement.field_459.id), 2, gl.FLOAT, false, 16, 0);
            gl.vertexAttribPointer(var4_2.method_490(ShaderElement.field_466.id), 2, gl.FLOAT, false, 16, 8);
            gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
            var4.method_512();
        };
    }
}
