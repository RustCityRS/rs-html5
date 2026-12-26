import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_76 } from '../../../unidentified/class_76';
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

// 854 obf: bootstrap.bwr
export interface EffectState {
    // 854 obf: bootstrap.bwr._xkc
    method_686: () => void;

    // 854 obf: bootstrap.bwr._xke
    method_687: () => void;

    // 854 obf: bootstrap.bwr._beq
    method_64: () => void;

    // 854 obf: bootstrap.bwr._xkf
    method_688: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap.bwr._xki
    method_689: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap.bwr._xkj
    method_690: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap.bwr._xkl
    method_691: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap.bwr._xkm
    method_692: (arg0: Float32Array, arg1: number) => void;

    // 854 obf: bootstrap.bwr._xkg
    method_666: () => void;

    // 854 obf: bootstrap.bwr._ddj
    method_375: () => Float32Array;

    // 854 obf: bootstrap.bwr._ddh
    method_373: () => Float32Array;

    // 854 obf: bootstrap.bwr._ddi
    method_374: () => Float32Array;

    // 854 obf: bootstrap.bwr._xkn
    method_693: () => Float32Array;

    // 854 obf: bootstrap.bwr._xkp
    method_609: (arg0: GLProgram) => void;

    // 854 obf: bootstrap.bwr._xkr
    method_694: () => boolean;

    // 854 obf: bootstrap.bwr._xks
    method_695: () => void;

    // 854 obf: bootstrap.bwr._xku
    method_696: () => void;

    // 854 obf: bootstrap.bwr._hyz
    method_340: () => boolean;

    // 854 obf: bootstrap.bwr._hyy
    method_339: () => void;

    // 854 obf: bootstrap.bwr._hyw
    method_338: () => void;

    // 854 obf: bootstrap.bwr._xkv
    method_697: (arg0: number) => void;

    // 854 obf: bootstrap.bwr._xkx
    method_698: (arg0: number) => void;

    // 854 obf: bootstrap.bwr._xkz
    method_699: (arg0: number) => boolean;

    // 854 obf: bootstrap.bwr._mqh
    method_122: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bwr._mqj
    method_124: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bwr._mqk
    method_126: (arg0: number) => boolean;

    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_85): PointLightEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_86): SSAOEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_87): SunLightShadows;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_88): FogEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_89): GlobalEnvironmentMapping;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_90): BloomEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_91): LevelsEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_92): ColourCorrectionEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_93): SkyboxEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_94): WaterExtinctionEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_95): class_76;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_96): CutoutEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_97): TemporalAntialiasingEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_98): DepthOfFieldEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_99): WobbleEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: typeof EffectId.field_100): LightScatteringEffect;
    // 854 obf: bootstrap.bwr._krg
    method_608(arg0: number): Effect;

    // 854 obf: bootstrap.bwr._xla
    method_700: (
        arg0:
            | typeof EffectId.field_89
            | typeof EffectId.field_88
            | typeof EffectId.field_85
            | typeof EffectId.field_94
            | typeof EffectId.field_96
            | typeof EffectId.field_100,
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.bwr._xlb
    method_701: () => unknown[];

    // 854 obf: bootstrap.bwr._rz
    method_291: () => void;
}

// 854 obf: bootstrap.bwr.a
// 854 obf: bootstrap.bwr
export const EffectState = (arg0: {
    // 854 obf: bootstrap._bi
    field_261: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_339: unknown;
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
        bindOnscreenFramebuffer: (arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null) => void;
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_324: () => void;
        method_325: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_326: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_433: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_624: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_606: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_607: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_128: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_129: () => void;
                method_322: () => unknown;
            } | null
        ) => void;
        method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_320: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7637: (
        arg0: {
            // 854 obf: bootstrap._emv
            field_412: Float32Array;
            // 854 obf: bootstrap._emz
            field_555: number;
            // 854 obf: bootstrap._emy
            field_575: Float32Array;
            // 854 obf: bootstrap._emw
            field_574: number;
            // 854 obf: bootstrap._enb
            field_576: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7638: (arg0: {
        // 854 obf: bootstrap._emv
        field_412: Float32Array;
        // 854 obf: bootstrap._emz
        field_555: number;
        // 854 obf: bootstrap._emy
        field_575: Float32Array;
        // 854 obf: bootstrap._emw
        field_574: number;
        // 854 obf: bootstrap._enb
        field_576: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_261;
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
        field_412: var11,
        field_574: -1,
        field_575: var11,
        field_555: -1,
        field_576: var11
    };
    const var17 = {
        field_412: var12,
        field_574: -1,
        field_575: var12,
        field_555: -1,
        field_576: var12
    };
    const var18 = {
        field_412: var13,
        field_574: -1,
        field_575: var13,
        field_555: -1,
        field_576: var13
    };
    const var19 = {
        field_412: var14,
        field_574: -1,
        field_575: var14,
        field_555: -1,
        field_576: var14
    };
    const var20 = {
        field_412: var15,
        field_574: -1,
        field_575: var15,
        field_555: -1,
        field_576: var15
    };
    const var21 = new Array<
        Effect & {
            // 854 obf: bootstrap._czm
            method_131: () => void;

            // 854 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 854 obf: bootstrap._utc
                    method_133: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 854 obf: bootstrap._usj
                    method_274: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 854 obf: bootstrap._rz
            method_291?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_261 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_261;
        var21[EffectId.field_97] = new TemporalAntialiasingEffect({ field_261: var4 });
        var21[EffectId.field_89] = new GlobalEnvironmentMapping({ field_261: var4 });
        var21[EffectId.field_88] = new FogEffect({ field_261: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_261: var4
        });
        var21[EffectId.field_85] = new PointLightEffect({
            field_261: var4
        });
        var21[EffectId.field_86] = new SSAOEffect({
            field_261: var4
        });
        var21[EffectId.field_87] = new SunLightShadows({
            field_261: var4,
            field_732: var3
        });
        var21[EffectId.field_90] = new BloomEffect({
            field_261: var4
        });
        var21[EffectId.field_98] = new DepthOfFieldEffect({ field_261: var4 });
        var21[EffectId.field_99] = new WobbleEffect({
            field_261: var4
        });
        var21[EffectId.field_91] = new LevelsEffect({
            field_261: var4
        });
        var21[EffectId.field_92] = new ColourCorrectionEffect({
            field_261: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_93] = new SkyboxEffect({
            field_261: var4
        });
        var21[EffectId.field_94] = new WaterExtinctionEffect({ field_261: var4 });
        var21[EffectId.field_95] = new class_76({
            field_261: var4
        });
        var21[EffectId.field_96] = new CutoutEffect({
            field_261: var4
        });
        var21[EffectId.field_100] = new LightScatteringEffect({
            field_261: var4
        });
    } else {
        throw new Error('1928 ');
    }

    // 854 obf: bootstrap.bwr._xkc
    var3.method_686 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_412[0], var16.field_412[1], var16.field_412[2], var16.field_412[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_131();
        }
    };

    // 854 obf: bootstrap.bwr._xke
    var3.method_687 = (): void => {
        var5 = false;
    };

    // 854 obf: bootstrap.bwr._beq
    var3.method_64 = (): void => {
        var3.method_688(var11, 0);
        var3.method_689(var12, 0);
        var3.method_690(var13, 0);
        var3.method_691(var14, 0);
        var3.method_692(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_64();
        }
    };

    // 854 obf: bootstrap.bwr._xkf
    var3.method_688 = (arg0: Float32Array, arg1: number): void => {
        method_7637(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_412[0], var16.field_412[1], var16.field_412[2], var16.field_412[3]);
        }
    };

    // 854 obf: bootstrap.bwr._xkg
    var3.method_666 = (): void => {
        var4.gl.clearColor(var16.field_412[0], var16.field_412[1], var16.field_412[2], var16.field_412[3]);
    };

    // 854 obf: bootstrap.bwr._xki
    var3.method_689 = (arg0: Float32Array, arg1: number): void => {
        method_7637(var17, new Float32Array(arg0), arg1);
    };

    // 854 obf: bootstrap.bwr._ddj
    var3.method_375 = () => {
        return var17.field_412;
    };

    // 854 obf: bootstrap.bwr._xkj
    var3.method_690 = (arg0: Float32Array, arg1: number): void => {
        method_7637(var18, new Float32Array(arg0), arg1);
    };

    // 854 obf: bootstrap.bwr._ddh
    var3.method_373 = () => {
        return var18.field_412;
    };

    // 854 obf: bootstrap.bwr._xkl
    var3.method_691 = (arg0: Float32Array, arg1: number): void => {
        method_7637(var19, new Float32Array(arg0), arg1);
    };

    // 854 obf: bootstrap.bwr._ddi
    var3.method_374 = () => {
        return var19.field_412;
    };

    // 854 obf: bootstrap.bwr._xkm
    var3.method_692 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7637(var20, new Float32Array(arg0), arg1);
    };

    // 854 obf: bootstrap.bwr._xkn
    var3.method_693 = () => {
        return var20.field_412;
    };
    method_7637 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_412 = arg1;
            var7 = false;
            arg0.field_555 = 0;
        } else {
            arg0.field_575 = new Float32Array(arg0.field_412);
            arg0.field_574 = var8;
            arg0.field_576 = arg1;
            arg0.field_555 = var8 + arg2;
        }
    };

    // 854 obf: bootstrap.bwr._xkp
    Object.defineProperty(var3, 'method_609', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_274(ShaderElement.field_108.id) !== undefined) {
                arg0.method_133(ShaderElement.field_108, var17.field_412);
            }
            if (arg0.method_274(ShaderElement.field_110.id) !== undefined) {
                arg0.method_133(ShaderElement.field_110, var18.field_412);
            }
            if (arg0.method_274(ShaderElement.field_111.id) !== undefined) {
                arg0.method_133(ShaderElement.field_111, var19.field_412);
            }
            arg0.method_133(ShaderElement.field_109, var20.field_412);
        }
    });

    // 854 obf: bootstrap.bwr._xkr
    var3.method_694 = (): boolean => {
        return var9;
    };

    // 854 obf: bootstrap.bwr._xks
    var3.method_695 = (): void => {
        var9 = true;
    };

    // 854 obf: bootstrap.bwr._xku
    var3.method_696 = (): void => {
        var9 = false;
    };

    // 854 obf: bootstrap.bwr._hyz
    var3.method_340 = (): boolean => {
        return var10;
    };

    // 854 obf: bootstrap.bwr._hyy
    var3.method_339 = (): void => {
        var10 = true;
    };

    // 854 obf: bootstrap.bwr._hyw
    var3.method_338 = (): void => {
        var10 = false;
    };

    // 854 obf: bootstrap.bwr._xkv
    var3.method_697 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 854 obf: bootstrap.bwr._xkx
    var3.method_698 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 854 obf: bootstrap.bwr._xkz
    var3.method_699 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 854 obf: bootstrap.bwr._mqh
    var3.method_122 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_122(arg1);
    };

    // 854 obf: bootstrap.bwr._mqj
    var3.method_124 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_124(arg1);
    };

    // 854 obf: bootstrap.bwr._mqk
    var3.method_126 = (arg0: number) => {
        return var21[arg0].method_126();
    };

    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_85): PointLightEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_86): SSAOEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_87): SunLightShadows;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_88): FogEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_89): GlobalEnvironmentMapping;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_90): BloomEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_91): LevelsEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_92): ColourCorrectionEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_93): SkyboxEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_94): WaterExtinctionEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_95): class_76;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_96): CutoutEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_97): TemporalAntialiasingEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_98): DepthOfFieldEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_99): WobbleEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: typeof EffectId.field_100): LightScatteringEffect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: number): Effect;
    // 854 obf: bootstrap.bwr._krg
    function method_608(arg0: number) {
        return var21[arg0];
    }
    var3.method_608 = method_608;

    // 854 obf: bootstrap.bwr._xla
    Object.defineProperty(var3, 'method_700', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_89
                | typeof EffectId.field_88
                | typeof EffectId.field_85
                | typeof EffectId.field_94
                | typeof EffectId.field_96
                | typeof EffectId.field_100,
            arg1: GLProgram & {
                // 854 obf: bootstrap._utc
                method_133: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 854 obf: bootstrap._usj
                method_274: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 854 obf: bootstrap.bwr._xlb
    var3.method_701 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_97].isEnabled() && !var21[EffectId.field_97].method_120()) {
            var1.push(var21[EffectId.field_97]);
        }
        if (var21[EffectId.field_96].isEnabled() && !var21[EffectId.field_96].method_120()) {
            var1.push(var21[EffectId.field_96]);
        }
        if (var21[EffectId.field_86].isEnabled() && !var21[EffectId.field_86].method_120()) {
            var1.push(var21[EffectId.field_86]);
        }
        if (var21[EffectId.field_90].isEnabled() && !var21[EffectId.field_90].method_120()) {
            var1.push(var21[EffectId.field_90]);
        }
        if (var21[EffectId.field_98].isEnabled() && !var21[EffectId.field_98].method_120()) {
            var1.push(var21[EffectId.field_98]);
        }
        if (var21[EffectId.field_99].isEnabled() && !var21[EffectId.field_99].method_120()) {
            var1.push(var21[EffectId.field_99]);
        }
        if (var21[EffectId.field_91].isEnabled() && !var21[EffectId.field_91].method_120()) {
            var1.push(var21[EffectId.field_91]);
        }
        if (var21[EffectId.field_92].isEnabled() && !var21[EffectId.field_92].method_120()) {
            var1.push(var21[EffectId.field_92]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_120()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 854 obf: bootstrap.bwr._rz
    var3.method_291 = (): void => {
        var8++;
        method_7638(var16);
        if (method_7638(var17)) {
            var7 = false;
        }
        if (method_7638(var18)) {
            var7 = false;
        }
        if (method_7638(var19)) {
            var7 = false;
        }
        if (method_7638(var20)) {
            var7 = false;
        }
        var21[EffectId.field_88].method_291!(var8);
        var21[EffectId.field_91].method_291!(var8);
        var21[EffectId.field_92].method_291!(var8);
        var21[EffectId.field_86].method_291!(var8);
        var21[EffectId.field_90].method_291!(var8);
        var21[EffectId.field_98].method_291!(var8);
        var21[EffectId.field_99].method_291!(var8);
        var21[EffectId.field_93].method_291!(var8);
    };
    method_7638 = (arg0) => {
        if (arg0.field_555 >= var8) {
            const var1 = (var8 - arg0.field_574) / (arg0.field_555 - arg0.field_574);
            for (let var2 = 0; var2 < arg0.field_575.length; var2++) {
                arg0.field_412[var2] = arg0.field_575[var2] + var1 * (arg0.field_576[var2] - arg0.field_575[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
