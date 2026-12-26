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

// 822 obf: bootstrap.dn.a
// 822 obf: bootstrap.dn
export class SunLightShadows extends Effect {
    // 822 obf: bootstrap._ehy
    readonly method_415: () => number;

    // 822 obf: bootstrap._eia
    readonly method_416: (arg0: number) => void;

    // 822 obf: bootstrap._eic
    readonly method_417: (arg0: number) => void;

    // 822 obf: bootstrap._eid
    readonly method_418: (arg0: number) => void;

    // 822 obf: bootstrap._eif
    readonly method_419: () => number;

    // 822 obf: bootstrap._eig
    readonly method_420: (arg0: number) => void;

    // 822 obf: bootstrap._eih
    readonly method_421: () => number;

    // 822 obf: bootstrap._eij
    readonly method_422: (arg0: number) => void;

    // 822 obf: bootstrap._eik
    readonly method_423: (arg0: number) => void;

    // 822 obf: bootstrap._eil
    readonly method_424: (arg0: number) => void;

    // 822 obf: bootstrap._ein
    readonly method_425: () => number;

    // 822 obf: bootstrap._eio
    readonly method_426: () => number;

    // 822 obf: bootstrap._eip
    readonly method_213: (arg0: number) => void;

    // 822 obf: bootstrap._eit
    readonly field_554: number;

    // 822 obf: bootstrap._eiv
    readonly field_555: number;

    // 822 obf: bootstrap._eix
    readonly field_556: number;

    // 822 obf: bootstrap._eiy
    readonly method_427: () => number;

    // 822 obf: bootstrap._eja
    readonly method_428: (arg0: number) => void;

    // 822 obf: bootstrap._ejb
    readonly method_429: () => boolean;

    // 822 obf: bootstrap._ejd
    readonly method_430: () => unknown;

    // 822 obf: bootstrap._eje
    readonly method_431: () => unknown;

    // 822 obf: bootstrap._ejg
    readonly method_432: () => Float32Array;

    // 822 obf: bootstrap._ejh
    readonly method_433: () => void;

    // 822 obf: bootstrap._eji
    readonly method_434: () => void;

    // 822 obf: bootstrap._dqd
    override readonly method_277: () => void;

    // 822 obf: bootstrap._dqf
    override readonly method_278: () => void;

    // 822 obf: bootstrap._cyt
    override readonly clearInner: () => void;

    // 822 obf: bootstrap._cyu
    readonly method_292: () => void;

    // 822 obf: bootstrap._dqh
    override readonly method_282: (arg0: {
        // 822 obf: bootstrap._ejj
        field_552: unknown;
        // 822 obf: bootstrap._ejk
        field_553: Float32Array | number[];
    }) => void;

    // 822 obf: bootstrap._ejl
    readonly method_435: (arg0: GLProgram) => void;

    // 822 obf: bootstrap._ejq
    readonly method_436: (
        arg0: {
            // 822 obf: bootstrap.bindTexture
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            // 822 obf: bootstrap.gl
            gl: WebGLRenderingContext;

            // 822 obf: bootstrap._mep
            method_329: () => void;

            // 822 obf: bootstrap._meo
            bindOnscreenFramebuffer: (arg0: unknown) => void;

            // 822 obf: bootstrap._mcu
            getCanvasWidth: () => number;

            // 822 obf: bootstrap._mcv
            getCanvasHeight: () => number;

            // 822 obf: bootstrap._mdc
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

            // 822 obf: bootstrap._mdb
            setBlendState: (arg0: boolean) => void;
        },
        arg1: {
            // 822 obf: bootstrap._exr
            method_165: () => unknown;
        },
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 822 obf: bootstrap._dqi
    override readonly method_284: () => void;

    // 822 obf: bootstrap._ejs
    readonly method_437: () => unknown;

    // 822 obf: bootstrap.dn.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            method_179: () => void;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            gl: WebGLRenderingContext;
            method_414: () => boolean;
            bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => number;
        };
        // 822 obf: bootstrap._ehx
        field_551: EffectState;
    }) {
        if (arg0.field_236 === undefined) {
            throw new Error('860 ');
        }

        let var2: typeof arg0.field_236;
        let var3: EffectState;
        super({ field_477: EffectId.field_384 });
        const var1 = this;
        var2 = arg0.field_236;
        var3 = arg0.field_551;

        let var4 = 2048;
        this.method_415 = (): number => var4;

        this.method_416 = function method_4175(arg0: number): void {
            var4 = arg0;
            this.method_434();
            this.method_433();
        };
        let var5: number;
        let var6: Framebuffer | null = null;
        let var7 = 0.5;
        this.method_417 = (arg0: number): void => {
            var7 = arg0;
        };
        let var8: number;
        this.method_418 = (arg0: number): void => {
            var8 = arg0;
        };

        this.method_419 = (): number => var8;
        let var9: number;
        this.method_420 = (arg0: number): void => {
            var9 = arg0;
        };

        this.method_421 = (): number => {
            return var9;
        };
        let var10 = 0.008;
        this.method_422 = (arg0: number): void => {
            var10 = arg0;
        };
        let var11 = 1.1;
        this.method_423 = (arg0: number): void => {
            var11 = arg0;
        };
        let var12 = 4;
        this.method_424 = (arg0: number): void => {
            var12 = arg0;
        };
        const var13 = new Float32Array(4);
        this.method_425 = (): number => {
            return ShadowQuality.field_394;
        };
        let var14 = ShadowQuality.field_394;
        this.method_426 = (): number => var14;

        this.method_213 = (arg0: number): void => {
            const selector = arg0;
            if (selector === ShadowQuality.LOW) {
                this.method_416(1024);
            } else if (selector === ShadowQuality.field_394 || selector === ShadowQuality.HIGH) {
                this.method_416(2048);
            } else if (selector === (ShadowQuality as typeof ShadowQuality & { field_557: number }).field_557) {
                this.method_416(4096);
            } else {
                var14 = ShadowQuality.field_394;
                this.method_416(2048);
            }
            var14 = arg0;
        };
        this.field_554 = 0;
        this.field_555 = 1;
        this.field_556 = 2;
        let var15 = this.field_556;
        this.method_427 = (): number => var15;

        this.method_428 = (arg0: number): void => {
            var15 = arg0;
        };
        let var16 = false;
        this.method_429 = (): boolean => {
            return var16;
        };
        let var17: unknown;
        this.method_430 = () => {
            return var17;
        };
        let var18: Float32Array | number[];
        this.method_431 = () => {
            return var18;
        };
        const var19 = mat4.create();
        this.method_432 = () => var19;
        let var20: GLProgram | null = null;
        this.method_433 = function method_4176(): void {
            if (var4 !== var5) {
                this.method_434();
                var5 = var4;
                var6 = var2.method_173(var5, var5, true, false, false);
                var6.method_155();
            }
        };

        this.method_434 = (): void => {
            var5 = -1;
            if (var6 !== null) {
                var6.method_156();
                var6 = null;
            }
        };

        this.method_277 = function method_4177(): void {
            this.method_433();
        };

        this.method_278 = function method_4178(): void {
            this.method_434();
            var1.clearInner();
        };
        let baseQuadBuffer: ScreenQuad | undefined;
        const filterProjection = mat4.create();
        this.clearInner = (): void => {
            baseQuadBuffer?.releaseResources();
            baseQuadBuffer = undefined;
            var20 = null;
        };

        this.method_292 = (): void => {
            var20 = null;
        };

        this.method_282 = (arg0): void => {
            if (!this.isEnabled() || var16) {
                throw new Error('861 ');
            }
            var2.method_179();
            var2.bindOnscreenFramebuffer(var6);
            var2.method_380(0, 0, var5, var5);
            var2.gl.clearColor(1, 1, 1, 1);
            var2.gl.clear(var2.gl.COLOR_BUFFER_BIT | var2.gl.DEPTH_BUFFER_BIT);
            var3.method_438();
            var17 = arg0.field_552;
            var18 = arg0.field_553;
            (
                mat4.method_227 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var17,
                    arg2: typeof var19
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_227
            )(var18, var17, var19);
            var16 = true;
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(var11, var12);
            var2.gl.enable(var2.gl.DEPTH_TEST);
            if (var2.method_414()) {
                var2.gl.colorMask(false, false, false, false);
            }
        };

        this.method_435 = function method_4179(arg0: GLProgram): void {
            if (arg0 !== var20) {
                const var1 = this.method_437();
                const var2_2 = (
                    var2.bindTexture as ((
                        arg0: { readonly field_214: 8 },
                        arg1: unknown,
                        arg2: number
                    ) => ReturnType<typeof var2.bindTexture>) &
                        typeof var2.bindTexture
                )(TextureUnits.field_126, var1 ? (var1 as { method_165: () => unknown }).method_165() : undefined, var2.gl.TEXTURE_2D);
                arg0.method_197(ShaderElement.field_267, var2_2);
                arg0.method_197(ShaderElement.field_265, var7);
                var13[0] = var8;
                var13[1] = 1 / var9;
                var13[2] = var10;
                var13[3] = 1 / var4;
                arg0.method_197(ShaderElement.field_268, var13);
                var20 = arg0;
            }
        };

        const method_7616 = (
            arg0: {
                // 822 obf: bootstrap._meo
                bindOnscreenFramebuffer: (arg0: unknown) => void;

                // 822 obf: bootstrap._mcu
                getCanvasWidth: () => number;

                // 822 obf: bootstrap._mcv
                getCanvasHeight: () => number;

                // 822 obf: bootstrap._mdc
                method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                // 822 obf: bootstrap._mdb
                setBlendState: (arg0: boolean) => void;
                // 822 obf: bootstrap.gl
                gl: WebGLRenderingContext;
            },
            arg1: GLProgram,
            arg2: unknown
        ): void => {
            arg0.bindOnscreenFramebuffer(arg2);
            const var1 = arg0.getCanvasWidth();
            const var2 = arg0.getCanvasHeight();
            arg0.method_380(0, 0, var1, var2);
            baseQuadBuffer ??= new ScreenQuad(arg0);
            baseQuadBuffer.set(0, 0, var1, var2, 0, 0, 1, 1);
            baseQuadBuffer.bind();
            const var3 = mat4.ortho(0, var1, 0, var2, 0.1, 5e3, filterProjection);
            arg0.setBlendState(false);
            arg0.gl.uniformMatrix4fv(arg1.method_310(ShaderElement.field_243.id)!, false, var3);
            arg0.gl.vertexAttribPointer(arg1.method_312(ShaderElement.field_362.id), 2, arg0.gl.FLOAT, false, 16, 0);
            arg0.gl.vertexAttribPointer(arg1.method_312(ShaderElement.field_369.id), 2, arg0.gl.FLOAT, false, 16, 8);
            arg0.gl.drawElements(arg0.gl.TRIANGLES, 6, arg0.gl.UNSIGNED_SHORT, 0);
        };

        this.method_436 = (arg0, arg1, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number): void => {
            const var1 = ShaderManager.getShader(ShaderType.field_470.id, undefined);
            ShaderManager.method_324(var1, true);
            const var2 = arg0.bindTexture(TextureUnits.field_225, arg1.method_165(), arg0.gl.TEXTURE_2D);
            arg0.gl.uniform1i(var1.method_310(ShaderElement.field_290.id)!, var2);
            arg0.gl.uniform4f(var1.method_310(ShaderElement.field_322.id)!, arg4, arg3, arg5, arg6);
            method_7616(arg0, var1, arg2);
            arg0.method_329();
        };

        this.method_284 = (): void => {
            if (!this.isEnabled() || !var16) {
                throw new Error('862 ');
            }
            var2.bindOnscreenFramebuffer(null);
            var16 = false;
            if (var2.method_414()) {
                var2.gl.colorMask(true, true, true, true);
            }
            var2.gl.enable(var2.gl.POLYGON_OFFSET_FILL);
            var2.gl.polygonOffset(0, 0);
        };

        this.method_437 = () => {
            if (var6 === null) {
                return null;
            } else {
                let var1 = var6.method_413();
                if (var1 === undefined) {
                    var1 = var6.method_379();
                }
                return var1;
            }
        };
    }
}
