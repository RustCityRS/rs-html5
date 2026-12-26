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

// 855 obf: bootstrap.sb.a
// 855 obf: bootstrap.sb
export class SunLightShadows extends Effect {
    // 855 obf: bootstrap._eev
    readonly method_514: () => number;

    // 855 obf: bootstrap._eew
    readonly method_515: (arg0: number) => void;

    // 855 obf: bootstrap._eey
    readonly method_516: (arg0: number) => void;

    // 855 obf: bootstrap._eez
    readonly method_517: (arg0: number) => void;

    // 855 obf: bootstrap._efa
    readonly method_518: () => number;

    // 855 obf: bootstrap._efc
    readonly method_519: (arg0: number) => void;

    // 855 obf: bootstrap._efd
    readonly method_520: () => number;

    // 855 obf: bootstrap._efe
    readonly method_521: (arg0: number) => void;

    // 855 obf: bootstrap._efh
    readonly method_522: (arg0: number) => void;

    // 855 obf: bootstrap._efi
    readonly method_523: (arg0: number) => void;

    // 855 obf: bootstrap._efk
    readonly method_524: () => number;

    // 855 obf: bootstrap._efl
    readonly method_525: () => number;

    // 855 obf: bootstrap._efn
    readonly method_509: (arg0: number) => void;

    // 855 obf: bootstrap._efp
    readonly field_825: number;

    // 855 obf: bootstrap._efr
    readonly field_826: number;

    // 855 obf: bootstrap._eft
    readonly field_827: number;

    // 855 obf: bootstrap._efv
    readonly method_526: () => number;

    // 855 obf: bootstrap._efw
    readonly method_527: (arg0: number) => void;

    // 855 obf: bootstrap._efy
    readonly method_528: () => boolean;

    // 855 obf: bootstrap._efz
    readonly method_529: () => unknown;

    // 855 obf: bootstrap._egb
    readonly method_530: () => unknown;

    // 855 obf: bootstrap._egd
    readonly method_531: () => Float32Array;

    // 855 obf: bootstrap._ege
    readonly method_532: () => void;

    // 855 obf: bootstrap._egg
    readonly method_533: () => void;

    // 855 obf: bootstrap._dnb
    override readonly method_371: () => void;

    // 855 obf: bootstrap._dnc
    override readonly method_372: () => void;

    // 855 obf: bootstrap._czb
    override readonly clearInner: () => void;

    // 855 obf: bootstrap._czc
    readonly method_441: () => void;

    // 855 obf: bootstrap._dne
    override readonly method_376: (arg0: {
        // 855 obf: bootstrap._egi
        field_823: unknown;
        // 855 obf: bootstrap._egk
        field_824: Float32Array | number[];
    }) => void;

    // 855 obf: bootstrap._egl
    readonly method_534: (arg0: GLProgram) => void;

    // 855 obf: bootstrap._egq
    readonly method_535: (
        arg0: {
            // 855 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 855 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 855 obf: bootstrap._mju
            method_431: () => void;

            // 855 obf: bootstrap._mjs
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 855 obf: bootstrap._mhv
            getCanvasWidth: () => number;

            // 855 obf: bootstrap._mhw
            getCanvasHeight: () => number;

            // 855 obf: bootstrap._mie
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 855 obf: bootstrap._mid
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 855 obf: bootstrap._eub
            method_101: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 855 obf: bootstrap._dng
    override readonly method_378: () => void;

    // 855 obf: bootstrap._egr
    readonly method_536: () => unknown;

    // 855 obf: bootstrap.sb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_186: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_513: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 855 obf: bootstrap._eet
        field_822: EffectState;
    }) {
        if (arg0.field_129 === undefined) {
            throw new Error('914 ');
        }

        let var2: typeof arg0.field_129;
        let var3: EffectState;
        super({ field_662: EffectId.field_742 });
        const var1 = this;
        var2 = arg0.field_129;
        var3 = arg0.field_822;

        let var4 = 2048;
        this.method_514 = (): number => var4;

        this.method_515 = function method_4264(arg0: number): void {
            var4 = arg0;
            this.method_533();
            this.method_532();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_516 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_517 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_518 = (): number => var8;
        let var9: number;
        this.method_519 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_520 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_521 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_522 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_523 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_524 = (): number => {
            return ShadowQuality.field_820;
        };
        let var14 = ShadowQuality.field_820;
        this.method_525 = (): number => var14;

        this.method_509 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_515(1024);
            } else if (selector === ShadowQuality.field_820 || selector === ShadowQuality.HIGH) {
                this.method_515(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_828: number }).field_828) {
                this.method_515(4096);
            } else {
                var14 = ShadowQuality.field_820;
                this.method_515(2048);
            }
            var14 = arg0;
        };
        this.field_825 = 0;
        this.field_826 = 1;
        this.field_827 = 2;
        let var15 = this.field_827;
        this.method_526 = (): number => var15;

        this.method_527 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_528 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_529 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_530 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_531 = () => var19;
        let var20: GLProgram | null = null;
        this.method_532 = function method_4265(): void {
            if (var4 !== var5) {
                this.method_533();
                var5 = var4;
                var6 = var2.method_180(var5, var5, true, false, false);
                var6.method_90();
            }
        };

        this.method_533 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_91();
                var6 = null;
            }
        };

        this.method_371 = function method_4266(): void {
            this.method_532();
        };

        this.method_372 = function method_4267(): void {
            this.method_533();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_441 = (): void => {
            var20 = null;
        };

        this.method_376 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('915 ');
            }
            var2.method_186();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_203(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_537();
            var17 = arg0.field_823;
            var18 = arg0.field_824;
            (
                mat4.method_326 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_326
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_513()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_534 = function method_4268(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_536();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_92: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_103, var1 ? (var1 as { method_101: () => unknown }).method_101() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_413(ShaderElement.field_195, var2_2);
                arg0.method_413(ShaderElement.field_193, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_413(ShaderElement.field_196, var13);
                var20 = arg0;
            }
        };

        const method_7603 = (
            arg0: {
                // 855 obf: bootstrap._mjs
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 855 obf: bootstrap._mhv
                getCanvasWidth: () => number;

                // 855 obf: bootstrap._mhw
                getCanvasHeight: () => number;

                // 855 obf: bootstrap._mie
                method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 855 obf: bootstrap._mid
                setBlendState: (arg0: boolean) => void;
                // 855 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_203(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_407(ShaderElement.field_171.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_409(ShaderElement.field_290.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_409(ShaderElement.field_297.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_535 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.method_391(ShaderType.field_718.id, undefined);
            ShaderManager.method_425(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_104, arg1.method_101(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_407(ShaderElement.field_218.id)!, var2);
            arg0.gl.uniform4f(var1.method_407(ShaderElement.field_250.id)!, arg4, arg3, arg5, arg6);
            method_7603(arg0, var1, arg2);
            arg0.method_431();
        };

        this.method_378 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('916 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_513()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_536 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_512();
                if (var1 === undefined) {
                    var1 = var6.method_428();
                }
                return var1;
            }
        };
    }
}
