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

// 780 obf: bootstrap.bnr.b
// 780 obf: bootstrap.bnr
export class SunLightShadows extends Effect {
    // 780 obf: bootstrap._edf
    readonly method_653: () => number;

    // 780 obf: bootstrap._edg
    readonly method_654: (arg0: number) => void;

    // 780 obf: bootstrap._edi
    readonly method_655: (arg0: number) => void;

    // 780 obf: bootstrap._edk
    readonly method_656: (arg0: number) => void;

    // 780 obf: bootstrap._edl
    readonly method_657: () => number;

    // 780 obf: bootstrap._edn
    readonly method_658: (arg0: number) => void;

    // 780 obf: bootstrap._edp
    readonly method_659: () => number;

    // 780 obf: bootstrap._edr
    readonly method_660: (arg0: number) => void;

    // 780 obf: bootstrap._eds
    readonly method_661: (arg0: number) => void;

    // 780 obf: bootstrap._edu
    readonly method_662: (arg0: number) => void;

    // 780 obf: bootstrap._edv
    readonly method_663: () => number;

    // 780 obf: bootstrap._edx
    readonly method_664: () => number;

    // 780 obf: bootstrap._edz
    readonly method_665: (arg0: number) => void;

    // 780 obf: bootstrap._eec
    readonly field_867: number;

    // 780 obf: bootstrap._eee
    readonly field_868: number;

    // 780 obf: bootstrap._eeg
    readonly field_869: number;

    // 780 obf: bootstrap._eei
    readonly method_666: () => number;

    // 780 obf: bootstrap._eej
    readonly method_667: (arg0: number) => void;

    // 780 obf: bootstrap._eel
    readonly method_668: () => boolean;

    // 780 obf: bootstrap._eem
    readonly method_669: () => unknown;

    // 780 obf: bootstrap._een
    readonly method_670: () => unknown;

    // 780 obf: bootstrap._eep
    readonly method_671: () => Float32Array;

    // 780 obf: bootstrap._eeq
    readonly method_672: () => void;

    // 780 obf: bootstrap._eer
    readonly method_673: () => void;

    // 780 obf: bootstrap._doe
    override readonly method_170: () => void;

    // 780 obf: bootstrap._dog
    override readonly method_171: () => void;

    // 780 obf: bootstrap._cxi
    override readonly clearInner: () => void;

    // 780 obf: bootstrap._cxj
    readonly method_264: () => void;

    // 780 obf: bootstrap._doi
    override readonly method_175: (arg0: {
        // 780 obf: bootstrap._eet
        field_865: unknown;
        // 780 obf: bootstrap._eev
        field_866: Float32Array | number[];
    }) => void;

    // 780 obf: bootstrap._eex
    readonly method_674: (arg0: GLProgram) => void;

    // 780 obf: bootstrap._efa
    readonly method_675: (
        arg0: {
            // 780 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 780 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 780 obf: bootstrap._lun
            method_571: () => void;

            // 780 obf: bootstrap._lum
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 780 obf: bootstrap._lst
            getCanvasWidth: () => number;

            // 780 obf: bootstrap._lsv
            getCanvasHeight: () => number;

            // 780 obf: bootstrap._ltd
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 780 obf: bootstrap._ltc
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 780 obf: bootstrap._esu
            method_573: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 780 obf: bootstrap._dok
    override readonly method_177: () => void;

    // 780 obf: bootstrap._efb
    readonly method_676: () => unknown;

    // 780 obf: bootstrap.bnr.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_652: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_628: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 780 obf: bootstrap._edd
        field_864: EffectState;
    }) {
        if (arg0.field_266 === undefined) {
            throw new Error('742 ');
        }

        let var2: typeof arg0.field_266;
        let var3: EffectState;
        super({ field_397: EffectId.field_385 });
        const var1 = this;
        var2 = arg0.field_266;
        var3 = arg0.field_864;

        let var4 = 2048;
        this.method_653 = (): number => var4;

        this.method_654 = function method_4182(arg0: number): void {
            var4 = arg0;
            this.method_673();
            this.method_672();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_655 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_656 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_657 = (): number => var8;
        let var9: number;
        this.method_658 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_659 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_660 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_661 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_662 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_663 = (): number => {
            return ShadowQuality.field_846;
        };
        let var14 = ShadowQuality.field_846;
        this.method_664 = (): number => var14;

        this.method_665 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_654(1024);
            } else if (selector === ShadowQuality.field_846 || selector === ShadowQuality.HIGH) {
                this.method_654(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_870: number }).field_870) {
                this.method_654(4096);
            } else {
                var14 = ShadowQuality.field_846;
                this.method_654(2048);
            }
            var14 = arg0;
        };
        this.field_867 = 0;
        this.field_868 = 1;
        this.field_869 = 2;
        let var15 = this.field_869;
        this.method_666 = (): number => var15;

        this.method_667 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_668 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_669 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_670 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_671 = () => var19;
        let var20: GLProgram | null = null;
        this.method_672 = function method_4183(): void {
            if (var4 !== var5) {
                this.method_673();
                var5 = var4;
                var6 = var2.method_568(var5, var5, true, false, false);
                var6.method_574();
            }
        };

        this.method_673 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_582();
                var6 = null;
            }
        };

        this.method_170 = function method_4184(): void {
            this.method_672();
        };

        this.method_171 = function method_4185(): void {
            this.method_673();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_264 = (): void => {
            var20 = null;
        };

        this.method_175 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('743 ');
            }
            var2.method_652();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_572(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_677();
            var17 = arg0.field_865;
            var18 = arg0.field_866;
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
            if (var2.method_628()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_674 = function method_4186(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_676();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_799: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_290, var1 ? (var1 as { method_573: () => unknown }).method_573() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_155(ShaderElement.field_87, var2_2);
                arg0.method_155(ShaderElement.field_85, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_155(ShaderElement.field_88, var13);
                var20 = arg0;
            }
        };

        const method_7395 = (
            arg0: {
                // 780 obf: bootstrap._lum
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 780 obf: bootstrap._lst
                getCanvasWidth: () => number;

                // 780 obf: bootstrap._lsv
                getCanvasHeight: () => number;

                // 780 obf: bootstrap._ltd
                method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 780 obf: bootstrap._ltc
                setBlendState: (arg0: boolean) => void;
                // 780 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_572(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_149(ShaderElement.field_63.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_151(ShaderElement.field_182.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_151(ShaderElement.field_189.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_675 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.method_555(ShaderType.field_787.id, undefined);
            ShaderManager.method_564(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_808, arg1.method_573(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_149(ShaderElement.field_110.id)!, var2);
            arg0.gl.uniform4f(var1.method_149(ShaderElement.field_142.id)!, arg4, arg3, arg5, arg6);
            method_7395(arg0, var1, arg2);
            arg0.method_571();
        };

        this.method_177 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('744 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_628()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_676 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_629();
                if (var1 === undefined) {
                    var1 = var6.method_575();
                }
                return var1;
            }
        };
    }
}
