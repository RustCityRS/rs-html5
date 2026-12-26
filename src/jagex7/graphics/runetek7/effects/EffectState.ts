import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_152 } from '../../../unidentified/class_152';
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

// 783 obf: bootstrap.hc
export interface EffectState {
    // 783 obf: bootstrap.hc._vqa
    method_1040: () => void;

    // 783 obf: bootstrap.hc._vqb
    method_1041: () => void;

    // 783 obf: bootstrap.hc._bki
    method_388: () => void;

    // 783 obf: bootstrap.hc._vqc
    method_1042: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap.hc._vqf
    method_1043: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap.hc._vqg
    method_1044: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap.hc._vqi
    method_1045: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap.hc._vqk
    method_1046: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: bootstrap.hc._vqd
    method_1001: () => void;

    // 783 obf: bootstrap.hc._ddj
    method_861: () => Float32Array;

    // 783 obf: bootstrap.hc._ddf
    method_859: () => Float32Array;

    // 783 obf: bootstrap.hc._ddh
    method_860: () => Float32Array;

    // 783 obf: bootstrap.hc._vqm
    method_1047: () => Float32Array;

    // 783 obf: bootstrap.hc._vqn
    method_1006: (arg0: GLProgram) => void;

    // 783 obf: bootstrap.hc._vqp
    method_1048: () => boolean;

    // 783 obf: bootstrap.hc._vqq
    method_1049: () => void;

    // 783 obf: bootstrap.hc._vqs
    method_1050: () => void;

    // 783 obf: bootstrap.hc._hof
    method_939: () => boolean;

    // 783 obf: bootstrap.hc._hoe
    method_938: () => void;

    // 783 obf: bootstrap.hc._hod
    method_937: () => void;

    // 783 obf: bootstrap.hc._vqt
    method_641: (arg0: number) => void;

    // 783 obf: bootstrap.hc._vqu
    method_640: (arg0: number) => void;

    // 783 obf: bootstrap.hc._vqv
    method_1051: (arg0: number) => boolean;

    // 783 obf: bootstrap.hc._mbl
    method_703: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.hc._mbm
    method_705: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.hc._mbo
    method_707: (arg0: number) => boolean;

    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_368): PointLightEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_369): SSAOEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_370): SunLightShadows;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_371): FogEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_150): GlobalEnvironmentMapping;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_372): BloomEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_373): LevelsEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_374): ColourCorrectionEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_375): SkyboxEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_376): WaterExtinctionEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_377): class_152;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_378): CutoutEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_379): TemporalAntialiasingEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_380): DepthOfFieldEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_381): WobbleEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: typeof EffectId.field_382): LightScatteringEffect;
    // 783 obf: bootstrap.hc._kez
    method_642(arg0: number): Effect;

    // 783 obf: bootstrap.hc._vqw
    method_1052: (
        arg0:
            | typeof EffectId.field_150
            | typeof EffectId.field_371
            | typeof EffectId.field_368
            | typeof EffectId.field_376
            | typeof EffectId.field_378
            | typeof EffectId.field_382,
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap.hc._vqx
    method_1053: () => unknown[];

    // 783 obf: bootstrap.hc._rq
    method_698: () => void;
}

// 783 obf: bootstrap.hc.a
// 783 obf: bootstrap.hc
export const EffectState = (arg0: {
    // 783 obf: bootstrap._bh
    field_159: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_847: unknown;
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
        bindOnscreenFramebuffer: (arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null) => void;
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_711: () => void;
        method_712: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_713: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_809: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_956: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_1004: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_1005: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_66: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_65: () => void;
                method_718: () => unknown;
            } | null
        ) => void;
        method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_709: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 783 obf: bootstrap._bi
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7490: (
        arg0: {
            // 783 obf: bootstrap._eju
            field_841: Float32Array;
            // 783 obf: bootstrap._ejx
            field_962: number;
            // 783 obf: bootstrap._ejw
            field_964: Float32Array;
            // 783 obf: bootstrap._ejv
            field_963: number;
            // 783 obf: bootstrap._ejz
            field_965: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7491: (arg0: {
        // 783 obf: bootstrap._eju
        field_841: Float32Array;
        // 783 obf: bootstrap._ejx
        field_962: number;
        // 783 obf: bootstrap._ejw
        field_964: Float32Array;
        // 783 obf: bootstrap._ejv
        field_963: number;
        // 783 obf: bootstrap._ejz
        field_965: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_159;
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
        field_841: var11,
        field_963: -1,
        field_964: var11,
        field_962: -1,
        field_965: var11
    };
    const var17 = {
        field_841: var12,
        field_963: -1,
        field_964: var12,
        field_962: -1,
        field_965: var12
    };
    const var18 = {
        field_841: var13,
        field_963: -1,
        field_964: var13,
        field_962: -1,
        field_965: var13
    };
    const var19 = {
        field_841: var14,
        field_963: -1,
        field_964: var14,
        field_962: -1,
        field_965: var14
    };
    const var20 = {
        field_841: var15,
        field_963: -1,
        field_964: var15,
        field_962: -1,
        field_965: var15
    };
    const var21 = new Array<
        Effect & {
            // 783 obf: bootstrap._cxl
            method_722: () => void;

            // 783 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 783 obf: bootstrap._tgh
                    method_664: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 783 obf: bootstrap._tfq
                    method_658: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 783 obf: bootstrap._rq
            method_698?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_159 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_159;
        var21[EffectId.field_379] = new TemporalAntialiasingEffect({ field_159: var4 });
        var21[EffectId.field_150] = new GlobalEnvironmentMapping({ field_159: var4 });
        var21[EffectId.field_371] = new FogEffect({ field_159: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_159: var4
        });
        var21[EffectId.field_368] = new PointLightEffect({
            field_159: var4
        });
        var21[EffectId.field_369] = new SSAOEffect({
            field_159: var4
        });
        var21[EffectId.field_370] = new SunLightShadows({
            field_159: var4,
            field_1184: var3
        });
        var21[EffectId.field_372] = new BloomEffect({
            field_159: var4
        });
        var21[EffectId.field_380] = new DepthOfFieldEffect({ field_159: var4 });
        var21[EffectId.field_381] = new WobbleEffect({
            field_159: var4
        });
        var21[EffectId.field_373] = new LevelsEffect({
            field_159: var4
        });
        var21[EffectId.field_374] = new ColourCorrectionEffect({
            field_159: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_375] = new SkyboxEffect({
            field_159: var4
        });
        var21[EffectId.field_376] = new WaterExtinctionEffect({ field_159: var4 });
        var21[EffectId.field_377] = new class_152({
            field_159: var4
        });
        var21[EffectId.field_378] = new CutoutEffect({
            field_159: var4
        });
        var21[EffectId.field_382] = new LightScatteringEffect({
            field_159: var4
        });
    } else {
        throw new Error('1790 ');
    }

    // 783 obf: bootstrap.hc._vqa
    var3.method_1040 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_841[0], var16.field_841[1], var16.field_841[2], var16.field_841[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_722();
        }
    };

    // 783 obf: bootstrap.hc._vqb
    var3.method_1041 = (): void => {
        var5 = false;
    };

    // 783 obf: bootstrap.hc._bki
    var3.method_388 = (): void => {
        var3.method_1042(var11, 0);
        var3.method_1043(var12, 0);
        var3.method_1044(var13, 0);
        var3.method_1045(var14, 0);
        var3.method_1046(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_388();
        }
    };

    // 783 obf: bootstrap.hc._vqc
    var3.method_1042 = (arg0: Float32Array, arg1: number): void => {
        method_7490(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_841[0], var16.field_841[1], var16.field_841[2], var16.field_841[3]);
        }
    };

    // 783 obf: bootstrap.hc._vqd
    var3.method_1001 = (): void => {
        var4.gl.clearColor(var16.field_841[0], var16.field_841[1], var16.field_841[2], var16.field_841[3]);
    };

    // 783 obf: bootstrap.hc._vqf
    var3.method_1043 = (arg0: Float32Array, arg1: number): void => {
        method_7490(var17, new Float32Array(arg0), arg1);
    };

    // 783 obf: bootstrap.hc._ddj
    var3.method_861 = () => {
        return var17.field_841;
    };

    // 783 obf: bootstrap.hc._vqg
    var3.method_1044 = (arg0: Float32Array, arg1: number): void => {
        method_7490(var18, new Float32Array(arg0), arg1);
    };

    // 783 obf: bootstrap.hc._ddf
    var3.method_859 = () => {
        return var18.field_841;
    };

    // 783 obf: bootstrap.hc._vqi
    var3.method_1045 = (arg0: Float32Array, arg1: number): void => {
        method_7490(var19, new Float32Array(arg0), arg1);
    };

    // 783 obf: bootstrap.hc._ddh
    var3.method_860 = () => {
        return var19.field_841;
    };

    // 783 obf: bootstrap.hc._vqk
    var3.method_1046 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7490(var20, new Float32Array(arg0), arg1);
    };

    // 783 obf: bootstrap.hc._vqm
    var3.method_1047 = () => {
        return var20.field_841;
    };
    method_7490 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_841 = arg1;
            var7 = false;
            arg0.field_962 = 0;
        } else {
            arg0.field_964 = new Float32Array(arg0.field_841);
            arg0.field_963 = var8;
            arg0.field_965 = arg1;
            arg0.field_962 = var8 + arg2;
        }
    };

    // 783 obf: bootstrap.hc._vqn
    Object.defineProperty(var3, 'method_1006', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_658(ShaderElement.field_236.id) !== undefined) {
                arg0.method_664(ShaderElement.field_236, var17.field_841);
            }
            if (arg0.method_658(ShaderElement.field_238.id) !== undefined) {
                arg0.method_664(ShaderElement.field_238, var18.field_841);
            }
            if (arg0.method_658(ShaderElement.field_239.id) !== undefined) {
                arg0.method_664(ShaderElement.field_239, var19.field_841);
            }
            arg0.method_664(ShaderElement.field_237, var20.field_841);
        }
    });

    // 783 obf: bootstrap.hc._vqp
    var3.method_1048 = (): boolean => {
        return var9;
    };

    // 783 obf: bootstrap.hc._vqq
    var3.method_1049 = (): void => {
        var9 = true;
    };

    // 783 obf: bootstrap.hc._vqs
    var3.method_1050 = (): void => {
        var9 = false;
    };

    // 783 obf: bootstrap.hc._hof
    var3.method_939 = (): boolean => {
        return var10;
    };

    // 783 obf: bootstrap.hc._hoe
    var3.method_938 = (): void => {
        var10 = true;
    };

    // 783 obf: bootstrap.hc._hod
    var3.method_937 = (): void => {
        var10 = false;
    };

    // 783 obf: bootstrap.hc._vqt
    var3.method_641 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 783 obf: bootstrap.hc._vqu
    var3.method_640 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 783 obf: bootstrap.hc._vqv
    var3.method_1051 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 783 obf: bootstrap.hc._mbl
    var3.method_703 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_703(arg1);
    };

    // 783 obf: bootstrap.hc._mbm
    var3.method_705 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_705(arg1);
    };

    // 783 obf: bootstrap.hc._mbo
    var3.method_707 = (arg0: number) => {
        return var21[arg0].method_707();
    };

    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_368): PointLightEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_369): SSAOEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_370): SunLightShadows;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_371): FogEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_150): GlobalEnvironmentMapping;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_372): BloomEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_373): LevelsEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_374): ColourCorrectionEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_375): SkyboxEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_376): WaterExtinctionEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_377): class_152;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_378): CutoutEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_379): TemporalAntialiasingEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_380): DepthOfFieldEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_381): WobbleEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: typeof EffectId.field_382): LightScatteringEffect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: number): Effect;
    // 783 obf: bootstrap.hc._kez
    function method_642(arg0: number) {
        return var21[arg0];
    }
    var3.method_642 = method_642;

    // 783 obf: bootstrap.hc._vqw
    Object.defineProperty(var3, 'method_1052', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_150
                | typeof EffectId.field_371
                | typeof EffectId.field_368
                | typeof EffectId.field_376
                | typeof EffectId.field_378
                | typeof EffectId.field_382,
            arg1: GLProgram & {
                // 783 obf: bootstrap._tgh
                method_664: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 783 obf: bootstrap._tfq
                method_658: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 783 obf: bootstrap.hc._vqx
    var3.method_1053 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_379].isEnabled() && !var21[EffectId.field_379].method_701()) {
            var1.push(var21[EffectId.field_379]);
        }
        if (var21[EffectId.field_378].isEnabled() && !var21[EffectId.field_378].method_701()) {
            var1.push(var21[EffectId.field_378]);
        }
        if (var21[EffectId.field_369].isEnabled() && !var21[EffectId.field_369].method_701()) {
            var1.push(var21[EffectId.field_369]);
        }
        if (var21[EffectId.field_372].isEnabled() && !var21[EffectId.field_372].method_701()) {
            var1.push(var21[EffectId.field_372]);
        }
        if (var21[EffectId.field_380].isEnabled() && !var21[EffectId.field_380].method_701()) {
            var1.push(var21[EffectId.field_380]);
        }
        if (var21[EffectId.field_381].isEnabled() && !var21[EffectId.field_381].method_701()) {
            var1.push(var21[EffectId.field_381]);
        }
        if (var21[EffectId.field_373].isEnabled() && !var21[EffectId.field_373].method_701()) {
            var1.push(var21[EffectId.field_373]);
        }
        if (var21[EffectId.field_374].isEnabled() && !var21[EffectId.field_374].method_701()) {
            var1.push(var21[EffectId.field_374]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_701()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 783 obf: bootstrap.hc._rq
    var3.method_698 = (): void => {
        var8++;
        method_7491(var16);
        if (method_7491(var17)) {
            var7 = false;
        }
        if (method_7491(var18)) {
            var7 = false;
        }
        if (method_7491(var19)) {
            var7 = false;
        }
        if (method_7491(var20)) {
            var7 = false;
        }
        var21[EffectId.field_371].method_698!(var8);
        var21[EffectId.field_373].method_698!(var8);
        var21[EffectId.field_374].method_698!(var8);
        var21[EffectId.field_369].method_698!(var8);
        var21[EffectId.field_372].method_698!(var8);
        var21[EffectId.field_380].method_698!(var8);
        var21[EffectId.field_381].method_698!(var8);
        var21[EffectId.field_375].method_698!(var8);
    };
    method_7491 = (arg0) => {
        if (arg0.field_962 >= var8) {
            const var1 = (var8 - arg0.field_963) / (arg0.field_962 - arg0.field_963);
            for (let var2 = 0; var2 < arg0.field_964.length; var2++) {
                arg0.field_841[var2] = arg0.field_964[var2] + var1 * (arg0.field_965[var2] - arg0.field_964[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
