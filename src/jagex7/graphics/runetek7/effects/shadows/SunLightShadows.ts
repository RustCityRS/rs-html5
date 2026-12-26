import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectState } from '../EffectState';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
import { ShaderManager } from '../../materials/shaders/ShaderManager';
import { ShaderType } from '../../materials/shaders/ShaderType';
import { TextureUnits } from '../../materials/textures/TextureUnits';
import { ScreenQuad } from '../../renderer/ScreenQuad';
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShadowQuality } from './ShadowQuality';

// 854 obf: bootstrap.bt.a
// 854 obf: bootstrap.bt
export class SunLightShadows extends Effect {
    // 854 obf: bootstrap._efm
    readonly method_643: () => number;

    // 854 obf: bootstrap._efo
    readonly method_644: (arg0: number) => void;

    // 854 obf: bootstrap._efp
    readonly method_645: (arg0: number) => void;

    // 854 obf: bootstrap._efq
    readonly method_646: (arg0: number) => void;

    // 854 obf: bootstrap._efs
    readonly method_647: () => number;

    // 854 obf: bootstrap._eft
    readonly method_648: (arg0: number) => void;

    // 854 obf: bootstrap._efv
    readonly method_649: () => number;

    // 854 obf: bootstrap._efw
    readonly method_650: (arg0: number) => void;

    // 854 obf: bootstrap._efy
    readonly method_651: (arg0: number) => void;

    // 854 obf: bootstrap._efz
    readonly method_652: (arg0: number) => void;

    // 854 obf: bootstrap._egb
    readonly method_653: () => number;

    // 854 obf: bootstrap._egd
    readonly method_654: () => number;

    // 854 obf: bootstrap._egf
    readonly method_641: (arg0: number) => void;

    // 854 obf: bootstrap._egi
    readonly field_735: number;

    // 854 obf: bootstrap._egk
    readonly field_736: number;

    // 854 obf: bootstrap._egl
    readonly field_737: number;

    // 854 obf: bootstrap._egm
    readonly method_655: () => number;

    // 854 obf: bootstrap._ego
    readonly method_656: (arg0: number) => void;

    // 854 obf: bootstrap._egq
    readonly method_657: () => boolean;

    // 854 obf: bootstrap._egr
    readonly method_658: () => unknown;

    // 854 obf: bootstrap._egs
    readonly method_659: () => unknown;

    // 854 obf: bootstrap._egt
    readonly method_660: () => Float32Array;

    // 854 obf: bootstrap._egu
    readonly method_661: () => void;

    // 854 obf: bootstrap._egv
    readonly method_662: () => void;

    // 854 obf: bootstrap._dnt
    override readonly method_118: () => void;

    // 854 obf: bootstrap._dnv
    override readonly method_119: () => void;

    // 854 obf: bootstrap._czk
    override readonly clearInner: () => void;

    // 854 obf: bootstrap._czm
    readonly method_131: () => void;

    // 854 obf: bootstrap._dnw
    override readonly method_123: (arg0: {
        // 854 obf: bootstrap._egx
        field_733: unknown;
        // 854 obf: bootstrap._egz
        field_734: Float32Array | number[];
    }) => void;

    // 854 obf: bootstrap._ehb
    readonly method_663: (arg0: GLProgram) => void;

    // 854 obf: bootstrap._ehh
    readonly method_664: (
        arg0: {
            // 854 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 854 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 854 obf: bootstrap._mjn
            method_326: () => void;

            // 854 obf: bootstrap._mjl
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 854 obf: bootstrap._mhm
            getCanvasWidth: () => number;

            // 854 obf: bootstrap._mho
            getCanvasHeight: () => number;

            // 854 obf: bootstrap._mhx
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 854 obf: bootstrap._mhv
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 854 obf: bootstrap._eve
            method_130: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 854 obf: bootstrap._dnx
    override readonly method_125: () => void;

    // 854 obf: bootstrap._ehi
    readonly method_665: () => unknown;

    // 854 obf: bootstrap.bt.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_433: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_624: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 854 obf: bootstrap._efl
        field_732: EffectState;
    }) {
        if (arg0.field_261 === undefined) {
            throw new Error('1123 ');
        }

        let var2: typeof arg0.field_261;
        let var3: EffectState;
        super({ field_83: EffectId.field_87 });
        const var1 = this;
        var2 = arg0.field_261;
        var3 = arg0.field_732;

        let var4 = 2048;
        this.method_643 = (): number => var4;

        this.method_644 = function method_4262(arg0: number): void {
            var4 = arg0;
            this.method_662();
            this.method_661();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_645 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_646 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_647 = (): number => var8;
        let var9: number;
        this.method_648 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_649 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_650 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_651 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_652 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_653 = (): number => {
            return ShadowQuality.field_728;
        };
        let var14 = ShadowQuality.field_728;
        this.method_654 = (): number => var14;

        this.method_641 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_644(1024);
            } else if (selector === ShadowQuality.field_728 || selector === ShadowQuality.HIGH) {
                this.method_644(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_738: number }).field_738) {
                this.method_644(4096);
            } else {
                var14 = ShadowQuality.field_728;
                this.method_644(2048);
            }
            var14 = arg0;
        };
        this.field_735 = 0;
        this.field_736 = 1;
        this.field_737 = 2;
        let var15 = this.field_737;
        this.method_655 = (): number => var15;

        this.method_656 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_657 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_658 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_659 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_660 = () => var19;
        let var20: GLProgram | null = null;
        this.method_661 = function method_4263(): void {
            if (var4 !== var5) {
                this.method_662();
                var5 = var4;
                var6 = var2.method_320(var5, var5, true, false, false);
                var6.method_129();
            }
        };

        this.method_662 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_128();
                var6 = null;
            }
        };

        this.method_118 = function method_4264(): void {
            this.method_661();
        };

        this.method_119 = function method_4265(): void {
            this.method_662();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_131 = (): void => {
            var20 = null;
        };

        this.method_123 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('1124 ');
            }
            var2.method_433();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_323(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_666();
            var17 = arg0.field_733;
            var18 = arg0.field_734;
            (
                mat4.method_24 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_24
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_624()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_663 = function method_4266(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_665();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_243: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_253, var1 ? (var1 as { method_130: () => unknown }).method_130() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_133(ShaderElement.field_125, var2_2);
                arg0.method_133(ShaderElement.field_123, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_133(ShaderElement.field_126, var13);
                var20 = arg0;
            }
        };

        const method_7618 = (
            arg0: {
                // 854 obf: bootstrap._mjl
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 854 obf: bootstrap._mhm
                getCanvasWidth: () => number;

                // 854 obf: bootstrap._mho
                getCanvasHeight: () => number;

                // 854 obf: bootstrap._mhx
                method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 854 obf: bootstrap._mhv
                setBlendState: (arg0: boolean) => void;
                // 854 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_323(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_274(ShaderElement.field_101.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_276(ShaderElement.field_220.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_276(ShaderElement.field_227.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_664 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.method_259(ShaderType.field_393.id, undefined);
            ShaderManager.method_288(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_254, arg1.method_130(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_274(ShaderElement.field_148.id)!, var2);
            arg0.gl.uniform4f(var1.method_274(ShaderElement.field_180.id)!, arg4, arg3, arg5, arg6);
            method_7618(arg0, var1, arg2);
            arg0.method_326();
        };

        this.method_125 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('1125 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_624()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_665 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_625();
                if (var1 === undefined) {
                    var1 = var6.method_322();
                }
                return var1;
            }
        };
    }
}
