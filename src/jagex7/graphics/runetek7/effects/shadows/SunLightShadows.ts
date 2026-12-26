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

// 789 obf: bootstrap.bap.a
// 789 obf: bootstrap.bap
export class SunLightShadows extends Effect {
    // 789 obf: bootstrap._efo
    readonly method_593: () => number;

    // 789 obf: bootstrap._efp
    readonly method_594: (arg0: number) => void;

    // 789 obf: bootstrap._efr
    readonly method_595: (arg0: number) => void;

    // 789 obf: bootstrap._efs
    readonly method_596: (arg0: number) => void;

    // 789 obf: bootstrap._eft
    readonly method_597: () => number;

    // 789 obf: bootstrap._efv
    readonly method_598: (arg0: number) => void;

    // 789 obf: bootstrap._efw
    readonly method_599: () => number;

    // 789 obf: bootstrap._efy
    readonly method_600: (arg0: number) => void;

    // 789 obf: bootstrap._efz
    readonly method_601: (arg0: number) => void;

    // 789 obf: bootstrap._egb
    readonly method_602: (arg0: number) => void;

    // 789 obf: bootstrap._egc
    readonly method_603: () => number;

    // 789 obf: bootstrap._ege
    readonly method_604: () => number;

    // 789 obf: bootstrap._egg
    readonly method_605: (arg0: number) => void;

    // 789 obf: bootstrap._egj
    readonly field_745: number;

    // 789 obf: bootstrap._egl
    readonly field_746: number;

    // 789 obf: bootstrap._egm
    readonly field_747: number;

    // 789 obf: bootstrap._ego
    readonly method_606: () => number;

    // 789 obf: bootstrap._egq
    readonly method_607: (arg0: number) => void;

    // 789 obf: bootstrap._egr
    readonly method_608: () => boolean;

    // 789 obf: bootstrap._egs
    readonly method_609: () => unknown;

    // 789 obf: bootstrap._egt
    readonly method_610: () => unknown;

    // 789 obf: bootstrap._egu
    readonly method_611: () => Float32Array;

    // 789 obf: bootstrap._egv
    readonly method_612: () => void;

    // 789 obf: bootstrap._egx
    readonly method_613: () => void;

    // 789 obf: bootstrap._dok
    override readonly method_451: () => void;

    // 789 obf: bootstrap._don
    override readonly method_452: () => void;

    // 789 obf: bootstrap._cyj
    override readonly clearInner: () => void;

    // 789 obf: bootstrap._cyk
    readonly method_515: () => void;

    // 789 obf: bootstrap._dop
    override readonly method_456: (arg0: {
        // 789 obf: bootstrap._egy
        field_743: unknown;
        // 789 obf: bootstrap._eha
        field_744: Float32Array | number[];
    }) => void;

    // 789 obf: bootstrap._ehc
    readonly method_614: (arg0: GLProgram) => void;

    // 789 obf: bootstrap._ehg
    readonly method_615: (
        arg0: {
            // 789 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 789 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 789 obf: bootstrap._lyv
            method_511: () => void;

            // 789 obf: bootstrap._lyt
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 789 obf: bootstrap._lxd
            getCanvasWidth: () => number;

            // 789 obf: bootstrap._lxf
            getCanvasHeight: () => number;

            // 789 obf: bootstrap._lxm
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 789 obf: bootstrap._lxl
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 789 obf: bootstrap._eup
            method_178: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 789 obf: bootstrap._dor
    override readonly method_458: () => void;

    // 789 obf: bootstrap._ehi
    readonly method_616: () => unknown;

    // 789 obf: bootstrap.bap.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_194: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_592: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 789 obf: bootstrap._efm
        field_742: EffectState;
    }) {
        if (arg0.field_259 === undefined) {
            throw new Error('556 ');
        }

        let var2: typeof arg0.field_259;
        let var3: EffectState;
        super({ field_628: EffectId.field_542 });
        const var1 = this;
        var2 = arg0.field_259;
        var3 = arg0.field_742;

        let var4 = 2048;
        this.method_593 = (): number => var4;

        this.method_594 = function method_4185(arg0: number): void {
            var4 = arg0;
            this.method_613();
            this.method_612();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_595 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_596 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_597 = (): number => var8;
        let var9: number;
        this.method_598 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_599 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_600 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_601 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_602 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_603 = (): number => {
            return ShadowQuality.field_740;
        };
        let var14 = ShadowQuality.field_740;
        this.method_604 = (): number => var14;

        this.method_605 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_594(1024);
            } else if (selector === ShadowQuality.field_740 || selector === ShadowQuality.HIGH) {
                this.method_594(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_748: number }).field_748) {
                this.method_594(4096);
            } else {
                var14 = ShadowQuality.field_740;
                this.method_594(2048);
            }
            var14 = arg0;
        };
        this.field_745 = 0;
        this.field_746 = 1;
        this.field_747 = 2;
        let var15 = this.field_747;
        this.method_606 = (): number => var15;

        this.method_607 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_608 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_609 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_610 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_611 = () => var19;
        let var20: GLProgram | null = null;
        this.method_612 = function method_4186(): void {
            if (var4 !== var5) {
                this.method_613();
                var5 = var4;
                var6 = var2.method_188(var5, var5, true, false, false);
                var6.method_166();
            }
        };

        this.method_613 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_167();
                var6 = null;
            }
        };

        this.method_451 = function method_4187(): void {
            this.method_612();
        };

        this.method_452 = function method_4188(): void {
            this.method_613();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_515 = (): void => {
            var20 = null;
        };

        this.method_456 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('557 ');
            }
            var2.method_194();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_248(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_617();
            var17 = arg0.field_743;
            var18 = arg0.field_744;
            (
                mat4.method_371 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_371
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_592()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_614 = function method_4189(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_616();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_240: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_251, var1 ? (var1 as { method_178: () => unknown }).method_178() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_494(ShaderElement.field_364, var2_2);
                arg0.method_494(ShaderElement.field_362, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_494(ShaderElement.field_365, var13);
                var20 = arg0;
            }
        };

        const method_7459 = (
            arg0: {
                // 789 obf: bootstrap._lyt
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 789 obf: bootstrap._lxd
                getCanvasWidth: () => number;

                // 789 obf: bootstrap._lxf
                getCanvasHeight: () => number;

                // 789 obf: bootstrap._lxm
                method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 789 obf: bootstrap._lxl
                setBlendState: (arg0: boolean) => void;
                // 789 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_248(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_488(ShaderElement.field_340.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_490(ShaderElement.field_459.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_490(ShaderElement.field_466.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_615 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_681.id, undefined);
            ShaderManager.method_507(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_252, arg1.method_178(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_488(ShaderElement.field_387.id)!, var2);
            arg0.gl.uniform4f(var1.method_488(ShaderElement.field_419.id)!, arg4, arg3, arg5, arg6);
            method_7459(arg0, var1, arg2);
            arg0.method_511();
        };

        this.method_458 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('558 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_592()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_616 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_591();
                if (var1 === undefined) {
                    var1 = var6.method_518();
                }
                return var1;
            }
        };
    }
}
