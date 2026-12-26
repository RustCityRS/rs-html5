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

// 831 obf: bootstrap.rq.a
// 831 obf: bootstrap.rq
export class SunLightShadows extends Effect {
    // 831 obf: bootstrap._eii
    readonly method_522: () => number;

    // 831 obf: bootstrap._eik
    readonly method_523: (arg0: number) => void;

    // 831 obf: bootstrap._eil
    readonly method_524: (arg0: number) => void;

    // 831 obf: bootstrap._eim
    readonly method_525: (arg0: number) => void;

    // 831 obf: bootstrap._ein
    readonly method_526: () => number;

    // 831 obf: bootstrap._eio
    readonly method_527: (arg0: number) => void;

    // 831 obf: bootstrap._eip
    readonly method_528: () => number;

    // 831 obf: bootstrap._eir
    readonly method_529: (arg0: number) => void;

    // 831 obf: bootstrap._eit
    readonly method_530: (arg0: number) => void;

    // 831 obf: bootstrap._eiv
    readonly method_531: (arg0: number) => void;

    // 831 obf: bootstrap._eiw
    readonly method_532: () => number;

    // 831 obf: bootstrap._eiy
    readonly method_533: () => number;

    // 831 obf: bootstrap._eja
    readonly method_145: (arg0: number) => void;

    // 831 obf: bootstrap._eje
    readonly field_1111: number;

    // 831 obf: bootstrap._ejg
    readonly field_1112: number;

    // 831 obf: bootstrap._eji
    readonly field_1113: number;

    // 831 obf: bootstrap._ejj
    readonly method_534: () => number;

    // 831 obf: bootstrap._ejk
    readonly method_535: (arg0: number) => void;

    // 831 obf: bootstrap._ejm
    readonly method_536: () => boolean;

    // 831 obf: bootstrap._ejo
    readonly method_537: () => unknown;

    // 831 obf: bootstrap._ejp
    readonly method_538: () => unknown;

    // 831 obf: bootstrap._ejr
    readonly method_539: () => Float32Array;

    // 831 obf: bootstrap._ejs
    readonly method_540: () => void;

    // 831 obf: bootstrap._ejt
    readonly method_541: () => void;

    // 831 obf: bootstrap._dpy
    override readonly method_348: () => void;

    // 831 obf: bootstrap._dqa
    override readonly method_349: () => void;

    // 831 obf: bootstrap._czc
    override readonly clearInner: () => void;

    // 831 obf: bootstrap._cze
    readonly method_363: () => void;

    // 831 obf: bootstrap._dqb
    override readonly method_353: (arg0: {
        // 831 obf: bootstrap._eju
        field_1109: unknown;
        // 831 obf: bootstrap._ejv
        field_1110: Float32Array | number[];
    }) => void;

    // 831 obf: bootstrap._ejx
    readonly method_542: (arg0: GLProgram) => void;

    // 831 obf: bootstrap._eka
    readonly method_543: (
        arg0: {
            // 831 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 831 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 831 obf: bootstrap._mks
            method_484: () => void;

            // 831 obf: bootstrap._mkr
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 831 obf: bootstrap._miy
            getCanvasWidth: () => number;

            // 831 obf: bootstrap._mja
            getCanvasHeight: () => number;

            // 831 obf: bootstrap._mji
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 831 obf: bootstrap._mjh
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 831 obf: bootstrap._eyh
            method_442: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 831 obf: bootstrap._dqd
    override readonly method_355: () => void;

    // 831 obf: bootstrap._ekc
    readonly method_544: () => unknown;

    // 831 obf: bootstrap.rq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_519: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_521: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 831 obf: bootstrap._eig
        field_1108: EffectState;
    }) {
        if (arg0.field_936 === undefined) {
            throw new Error('123 ');
        }

        let var2: typeof arg0.field_936;
        let var3: EffectState;
        super({ field_934: EffectId.field_645 });
        const var1 = this;
        var2 = arg0.field_936;
        var3 = arg0.field_1108;

        let var4 = 2048;
        this.method_522 = (): number => var4;

        this.method_523 = function method_4303(arg0: number): void {
            var4 = arg0;
            this.method_541();
            this.method_540();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_524 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_525 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_526 = (): number => var8;
        let var9: number;
        this.method_527 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_528 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_529 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_530 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_531 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_532 = (): number => {
            return ShadowQuality.field_659;
        };
        let var14 = ShadowQuality.field_659;
        this.method_533 = (): number => var14;

        this.method_145 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_523(1024);
            } else if (selector === ShadowQuality.field_659 || selector === ShadowQuality.HIGH) {
                this.method_523(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_1114: number }).field_1114) {
                this.method_523(4096);
            } else {
                var14 = ShadowQuality.field_659;
                this.method_523(2048);
            }
            var14 = arg0;
        };
        this.field_1111 = 0;
        this.field_1112 = 1;
        this.field_1113 = 2;
        let var15 = this.field_1113;
        this.method_534 = (): number => var15;

        this.method_535 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_536 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_537 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_538 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_539 = () => var19;
        let var20: GLProgram | null = null;
        this.method_540 = function method_4304(): void {
            if (var4 !== var5) {
                this.method_541();
                var5 = var4;
                var6 = var2.method_450(var5, var5, true, false, false);
                var6.method_417();
            }
        };

        this.method_541 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_418();
                var6 = null;
            }
        };

        this.method_348 = function method_4305(): void {
            this.method_540();
        };

        this.method_349 = function method_4306(): void {
            this.method_541();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_363 = (): void => {
            var20 = null;
        };

        this.method_353 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('124 ');
            }
            var2.method_519();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_452(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_545();
            var17 = arg0.field_1109;
            var18 = arg0.field_1110;
            (
                mat4.method_185 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_185
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_521()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_542 = function method_4307(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_544();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_1030: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_668, var1 ? (var1 as { method_442: () => unknown }).method_442() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_364(ShaderElement.field_732, var2_2);
                arg0.method_364(ShaderElement.field_730, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_364(ShaderElement.field_733, var13);
                var20 = arg0;
            }
        };

        const method_7577 = (
            arg0: {
                // 831 obf: bootstrap._mkr
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 831 obf: bootstrap._miy
                getCanvasWidth: () => number;

                // 831 obf: bootstrap._mja
                getCanvasHeight: () => number;

                // 831 obf: bootstrap._mji
                method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 831 obf: bootstrap._mjh
                setBlendState: (arg0: boolean) => void;
                // 831 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_452(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_410(ShaderElement.field_708.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_412(ShaderElement.field_827.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_412(ShaderElement.field_834.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_543 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.method_394(ShaderType.field_994.id, undefined);
            ShaderManager.method_431(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_1039, arg1.method_442(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_410(ShaderElement.field_755.id)!, var2);
            arg0.gl.uniform4f(var1.method_410(ShaderElement.field_787.id)!, arg4, arg3, arg5, arg6);
            method_7577(arg0, var1, arg2);
            arg0.method_484();
        };

        this.method_355 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('125 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_521()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_544 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_520();
                if (var1 === undefined) {
                    var1 = var6.method_451();
                }
                return var1;
            }
        };
    }
}
