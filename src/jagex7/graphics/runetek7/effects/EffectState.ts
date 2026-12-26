import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_93 } from '../../../unidentified/class_93';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { EffectId } from './EffectId';
import { FogEffect } from './fog/FogEffect';
import { GlobalEnvironmentMapping } from './globalenvironmentmapping/GlobalEnvironmentMapping';
import { PointLightEffect } from './lighting/PointLightEffect';
import { SSAOEffect } from './lighting/SSAOEffect';
import { LightScatteringEffect } from './lightscattering/LightScatteringEffect';
import { SunLightShadows } from './shadows/SunLightShadows';
import { SkyboxEffect } from './skybox/SkyboxEffect';
import { CutoutEffect } from './stippletransparency/CutoutEffect';
import { WaterExtinctionEffect } from './water/WaterExtinctionEffect';

// 822 obf: bootstrap.oe
export interface EffectState {
    // 822 obf: bootstrap.oe._wvd
    method_524: () => void;

    // 822 obf: bootstrap.oe._wvf
    method_525: () => void;

    // 822 obf: bootstrap.oe._bkr
    method_33: () => void;

    // 822 obf: bootstrap.oe._wvg
    method_526: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap.oe._wvk
    method_527: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap.oe._wvm
    method_528: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap.oe._wvo
    method_529: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap.oe._wvq
    method_530: (arg0: Float32Array, arg1: number) => void;

    // 822 obf: bootstrap.oe._wvi
    method_438: () => void;

    // 822 obf: bootstrap.oe._dfu
    method_87: () => Float32Array;

    // 822 obf: bootstrap.oe._dfr
    method_85: () => Float32Array;

    // 822 obf: bootstrap.oe._dft
    method_86: () => Float32Array;

    // 822 obf: bootstrap.oe._wvs
    method_531: () => Float32Array;

    // 822 obf: bootstrap.oe._wvu
    method_331: (arg0: GLProgram) => void;

    // 822 obf: bootstrap.oe._wvw
    method_532: () => boolean;

    // 822 obf: bootstrap.oe._wvy
    method_533: () => void;

    // 822 obf: bootstrap.oe._wwa
    method_534: () => void;

    // 822 obf: bootstrap.oe._hvd
    method_535: () => boolean;

    // 822 obf: bootstrap.oe._hvc
    method_536: () => void;

    // 822 obf: bootstrap.oe._hva
    method_537: () => void;

    // 822 obf: bootstrap.oe._wwb
    method_370: (arg0: number) => void;

    // 822 obf: bootstrap.oe._wwd
    method_369: (arg0: number) => void;

    // 822 obf: bootstrap.oe._wwf
    method_538: (arg0: number) => boolean;

    // 822 obf: bootstrap.oe._mmh
    method_281: (arg0: number, arg1: unknown) => void;

    // 822 obf: bootstrap.oe._mmj
    method_283: (arg0: number, arg1: unknown) => void;

    // 822 obf: bootstrap.oe._mmk
    method_285: (arg0: number) => boolean;

    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_383): PointLightEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_127): SSAOEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_384): SunLightShadows;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_385): FogEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_224): GlobalEnvironmentMapping;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_386): BloomEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_387): LevelsEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_388): ColourCorrectionEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_389): SkyboxEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_390): WaterExtinctionEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_391): class_93;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_133): CutoutEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_392): TemporalAntialiasingEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_393): DepthOfFieldEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_148): WobbleEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: typeof EffectId.field_149): LightScatteringEffect;
    // 822 obf: bootstrap.oe._kmx
    method_212(arg0: number): Effect;

    // 822 obf: bootstrap.oe._wwh
    method_539: (
        arg0:
            | typeof EffectId.field_224
            | typeof EffectId.field_385
            | typeof EffectId.field_383
            | typeof EffectId.field_390
            | typeof EffectId.field_133
            | typeof EffectId.field_149,
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap.oe._wwi
    method_540: () => unknown[];

    // 822 obf: bootstrap.oe._rt
    method_196: () => void;
}

// 822 obf: bootstrap.oe.a
// 822 obf: bootstrap.oe
export const EffectState = (arg0: {
    // 822 obf: bootstrap._bi
    field_236: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_64: unknown;
            clearColor: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            clear: (arg0: unknown) => void;
            COLOR_BUFFER_BIT: unknown;
            depthFunc: (arg0: unknown) => void;
            LEQUAL: unknown;
            LESS: unknown;
            TEXTURE_2D: unknown;
            uniform1i: (arg0: unknown, arg1: unknown) => void;
            uniform1f: (arg0: unknown, arg1: number) => void;
            uniform2f: (arg0: unknown, arg1: number, arg2: number) => void;
            uniformMatrix4fv: (arg0: unknown, arg1: boolean, arg2: null) => void;
            vertexAttribPointer: (arg0: unknown, arg1: number, arg2: unknown, arg3: boolean, arg4: number, arg5: number) => void;
            FLOAT: unknown;
            drawElements: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => void;
            TRIANGLES: unknown;
            UNSIGNED_SHORT: unknown;
        };
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null) => void;
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_381: () => void;
        method_382: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_329: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_179: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_414: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_327: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_328: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_156: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_155: () => void;
                method_379: () => unknown;
            } | null
        ) => void;
        method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_173: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7647: (
        arg0: {
            // 822 obf: bootstrap._epa
            field_494: Float32Array;
            // 822 obf: bootstrap._epe
            field_510: number;
            // 822 obf: bootstrap._epd
            field_599: Float32Array;
            // 822 obf: bootstrap._epc
            field_509: number;
            // 822 obf: bootstrap._epf
            field_600: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7648: (arg0: {
        // 822 obf: bootstrap._epa
        field_494: Float32Array;
        // 822 obf: bootstrap._epe
        field_510: number;
        // 822 obf: bootstrap._epd
        field_599: Float32Array;
        // 822 obf: bootstrap._epc
        field_509: number;
        // 822 obf: bootstrap._epf
        field_600: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_236;
    let var5 = false;
    let var6 = null;
    let var7 = false;
    let var8 = 0;
    let var9 = true;
    let var10 = true;
    const var11 = new Float32Array([0, 0, 0, 1]);
    const var12 = new Float32Array([0.7, 0.7, 0.7]);
    const var13 = new Float32Array([0.9, 0.9, 0.9]);
    const var14 = new Float32Array([0, 0, 0]);
    const var15 = new Float32Array([0.3, 1, 0.3]);
    const var16 = {
        field_494: var11,
        field_509: -1,
        field_599: var11,
        field_510: -1,
        field_600: var11
    };
    const var17 = {
        field_494: var12,
        field_509: -1,
        field_599: var12,
        field_510: -1,
        field_600: var12
    };
    const var18 = {
        field_494: var13,
        field_509: -1,
        field_599: var13,
        field_510: -1,
        field_600: var13
    };
    const var19 = {
        field_494: var14,
        field_509: -1,
        field_599: var14,
        field_510: -1,
        field_600: var14
    };
    const var20 = {
        field_494: var15,
        field_509: -1,
        field_599: var15,
        field_510: -1,
        field_600: var15
    };
    const var21 = new Array<
        Effect & {
            // 822 obf: bootstrap._cyu
            method_292: () => void;

            // 822 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 822 obf: bootstrap._ugc
                    method_197: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 822 obf: bootstrap._ufl
                    method_310: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 822 obf: bootstrap._rt
            method_196?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_236 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_236;
        var21[EffectId.field_392] = new TemporalAntialiasingEffect({ field_236: var4 });
        var21[EffectId.field_224] = new GlobalEnvironmentMapping({ field_236: var4 });
        var21[EffectId.field_385] = new FogEffect({ field_236: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_236: var4
        });
        var21[EffectId.field_383] = new PointLightEffect({
            field_236: var4
        });
        var21[EffectId.field_127] = new SSAOEffect({
            field_236: var4
        });
        var21[EffectId.field_384] = new SunLightShadows({
            field_236: var4,
            field_551: var3
        });
        var21[EffectId.field_386] = new BloomEffect({
            field_236: var4
        });
        var21[EffectId.field_393] = new DepthOfFieldEffect({ field_236: var4 });
        var21[EffectId.field_148] = new WobbleEffect({
            field_236: var4
        });
        var21[EffectId.field_387] = new LevelsEffect({
            field_236: var4
        });
        var21[EffectId.field_388] = new ColourCorrectionEffect({
            field_236: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_389] = new SkyboxEffect({
            field_236: var4
        });
        var21[EffectId.field_390] = new WaterExtinctionEffect({ field_236: var4 });
        var21[EffectId.field_391] = new class_93({
            field_236: var4
        });
        var21[EffectId.field_133] = new CutoutEffect({
            field_236: var4
        });
        var21[EffectId.field_149] = new LightScatteringEffect({
            field_236: var4
        });
    } else {
        throw new Error('1649 ');
    }

    // 822 obf: bootstrap.oe._wvd
    var3.method_524 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_494[0], var16.field_494[1], var16.field_494[2], var16.field_494[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_292();
        }
    };

    // 822 obf: bootstrap.oe._wvf
    var3.method_525 = (): void => {
        var5 = false;
    };

    // 822 obf: bootstrap.oe._bkr
    var3.method_33 = (): void => {
        var3.method_526(var11, 0);
        var3.method_527(var12, 0);
        var3.method_528(var13, 0);
        var3.method_529(var14, 0);
        var3.method_530(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_33();
        }
    };

    // 822 obf: bootstrap.oe._wvg
    var3.method_526 = (arg0: Float32Array, arg1: number): void => {
        method_7647(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_494[0], var16.field_494[1], var16.field_494[2], var16.field_494[3]);
        }
    };

    // 822 obf: bootstrap.oe._wvi
    var3.method_438 = (): void => {
        var4.gl.clearColor(var16.field_494[0], var16.field_494[1], var16.field_494[2], var16.field_494[3]);
    };

    // 822 obf: bootstrap.oe._wvk
    var3.method_527 = (arg0: Float32Array, arg1: number): void => {
        method_7647(var17, new Float32Array(arg0), arg1);
    };

    // 822 obf: bootstrap.oe._dfu
    var3.method_87 = () => {
        return var17.field_494;
    };

    // 822 obf: bootstrap.oe._wvm
    var3.method_528 = (arg0: Float32Array, arg1: number): void => {
        method_7647(var18, new Float32Array(arg0), arg1);
    };

    // 822 obf: bootstrap.oe._dfr
    var3.method_85 = () => {
        return var18.field_494;
    };

    // 822 obf: bootstrap.oe._wvo
    var3.method_529 = (arg0: Float32Array, arg1: number): void => {
        method_7647(var19, new Float32Array(arg0), arg1);
    };

    // 822 obf: bootstrap.oe._dft
    var3.method_86 = () => {
        return var19.field_494;
    };

    // 822 obf: bootstrap.oe._wvq
    var3.method_530 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7647(var20, new Float32Array(arg0), arg1);
    };

    // 822 obf: bootstrap.oe._wvs
    var3.method_531 = () => {
        return var20.field_494;
    };
    method_7647 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_494 = arg1;
            var7 = false;
            arg0.field_510 = 0;
        } else {
            arg0.field_599 = new Float32Array(arg0.field_494);
            arg0.field_509 = var8;
            arg0.field_600 = arg1;
            arg0.field_510 = var8 + arg2;
        }
    };

    // 822 obf: bootstrap.oe._wvu
    Object.defineProperty(var3, 'method_331', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_310(ShaderElement.field_250.id) !== undefined) {
                arg0.method_197(ShaderElement.field_250, var17.field_494);
            }
            if (arg0.method_310(ShaderElement.field_252.id) !== undefined) {
                arg0.method_197(ShaderElement.field_252, var18.field_494);
            }
            if (arg0.method_310(ShaderElement.field_253.id) !== undefined) {
                arg0.method_197(ShaderElement.field_253, var19.field_494);
            }
            arg0.method_197(ShaderElement.field_251, var20.field_494);
        }
    });

    // 822 obf: bootstrap.oe._wvw
    var3.method_532 = (): boolean => {
        return var9;
    };

    // 822 obf: bootstrap.oe._wvy
    var3.method_533 = (): void => {
        var9 = true;
    };

    // 822 obf: bootstrap.oe._wwa
    var3.method_534 = (): void => {
        var9 = false;
    };

    // 822 obf: bootstrap.oe._hvd
    var3.method_535 = (): boolean => {
        return var10;
    };

    // 822 obf: bootstrap.oe._hvc
    var3.method_536 = (): void => {
        var10 = true;
    };

    // 822 obf: bootstrap.oe._hva
    var3.method_537 = (): void => {
        var10 = false;
    };

    // 822 obf: bootstrap.oe._wwb
    var3.method_370 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 822 obf: bootstrap.oe._wwd
    var3.method_369 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 822 obf: bootstrap.oe._wwf
    var3.method_538 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 822 obf: bootstrap.oe._mmh
    var3.method_281 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_281(arg1);
    };

    // 822 obf: bootstrap.oe._mmj
    var3.method_283 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_283(arg1);
    };

    // 822 obf: bootstrap.oe._mmk
    var3.method_285 = (arg0: number) => {
        return var21[arg0].method_285();
    };

    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_383): PointLightEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_127): SSAOEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_384): SunLightShadows;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_385): FogEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_224): GlobalEnvironmentMapping;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_386): BloomEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_387): LevelsEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_388): ColourCorrectionEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_389): SkyboxEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_390): WaterExtinctionEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_391): class_93;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_133): CutoutEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_392): TemporalAntialiasingEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_393): DepthOfFieldEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_148): WobbleEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: typeof EffectId.field_149): LightScatteringEffect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: number): Effect;
    // 822 obf: bootstrap.oe._kmx
    function method_212(arg0: number) {
        return var21[arg0];
    }
    var3.method_212 = method_212;

    // 822 obf: bootstrap.oe._wwh
    Object.defineProperty(var3, 'method_539', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_224
                | typeof EffectId.field_385
                | typeof EffectId.field_383
                | typeof EffectId.field_390
                | typeof EffectId.field_133
                | typeof EffectId.field_149,
            arg1: GLProgram & {
                // 822 obf: bootstrap._ugc
                method_197: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 822 obf: bootstrap._ufl
                method_310: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 822 obf: bootstrap.oe._wwi
    var3.method_540 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_392].isEnabled() && !var21[EffectId.field_392].method_279()) {
            var1.push(var21[EffectId.field_392]);
        }
        if (var21[EffectId.field_133].isEnabled() && !var21[EffectId.field_133].method_279()) {
            var1.push(var21[EffectId.field_133]);
        }
        if (var21[EffectId.field_127].isEnabled() && !var21[EffectId.field_127].method_279()) {
            var1.push(var21[EffectId.field_127]);
        }
        if (var21[EffectId.field_386].isEnabled() && !var21[EffectId.field_386].method_279()) {
            var1.push(var21[EffectId.field_386]);
        }
        if (var21[EffectId.field_393].isEnabled() && !var21[EffectId.field_393].method_279()) {
            var1.push(var21[EffectId.field_393]);
        }
        if (var21[EffectId.field_148].isEnabled() && !var21[EffectId.field_148].method_279()) {
            var1.push(var21[EffectId.field_148]);
        }
        if (var21[EffectId.field_387].isEnabled() && !var21[EffectId.field_387].method_279()) {
            var1.push(var21[EffectId.field_387]);
        }
        if (var21[EffectId.field_388].isEnabled() && !var21[EffectId.field_388].method_279()) {
            var1.push(var21[EffectId.field_388]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_279()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 822 obf: bootstrap.oe._rt
    var3.method_196 = (): void => {
        var8++;
        method_7648(var16);
        if (method_7648(var17)) {
            var7 = false;
        }
        if (method_7648(var18)) {
            var7 = false;
        }
        if (method_7648(var19)) {
            var7 = false;
        }
        if (method_7648(var20)) {
            var7 = false;
        }
        var21[EffectId.field_385].method_196!(var8);
        var21[EffectId.field_387].method_196!(var8);
        var21[EffectId.field_388].method_196!(var8);
        var21[EffectId.field_127].method_196!(var8);
        var21[EffectId.field_386].method_196!(var8);
        var21[EffectId.field_393].method_196!(var8);
        var21[EffectId.field_148].method_196!(var8);
        var21[EffectId.field_389].method_196!(var8);
    };
    method_7648 = (arg0) => {
        if (arg0.field_510 >= var8) {
            const var1 = (var8 - arg0.field_509) / (arg0.field_510 - arg0.field_509);
            for (let var2 = 0; var2 < arg0.field_599.length; var2++) {
                arg0.field_494[var2] = arg0.field_599[var2] + var1 * (arg0.field_600[var2] - arg0.field_599[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
