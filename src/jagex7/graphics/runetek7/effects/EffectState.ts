import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import type { RT7Core } from '../RT7Core';
import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { class_33 } from '../../../unidentified/class_33';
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

// 789 obf: bootstrap.bj
export interface EffectState {
    // 789 obf: bootstrap.bj._wdo
    method_697: () => void;

    // 789 obf: bootstrap.bj._wdq
    method_698: () => void;

    // 789 obf: bootstrap.bj._bkh
    method_444: () => void;

    // 789 obf: bootstrap.bj._wds
    method_699: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap.bj._wdv
    method_700: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap.bj._wdw
    method_701: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap.bj._wdy
    method_702: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap.bj._wea
    method_703: (arg0: Float32Array, arg1: number) => void;

    // 789 obf: bootstrap.bj._wdt
    method_617: () => void;

    // 789 obf: bootstrap.bj._dew
    method_88: () => Float32Array;

    // 789 obf: bootstrap.bj._deu
    method_86: () => Float32Array;

    // 789 obf: bootstrap.bj._dev
    method_87: () => Float32Array;

    // 789 obf: bootstrap.bj._wec
    method_704: () => Float32Array;

    // 789 obf: bootstrap.bj._wed
    method_644: (arg0: GLProgram) => void;

    // 789 obf: bootstrap.bj._wee
    method_705: () => boolean;

    // 789 obf: bootstrap.bj._weg
    method_706: () => void;

    // 789 obf: bootstrap.bj._weh
    method_707: () => void;

    // 789 obf: bootstrap.bj._hqu
    method_708: () => boolean;

    // 789 obf: bootstrap.bj._hqt
    method_709: () => void;

    // 789 obf: bootstrap.bj._hqs
    method_710: () => void;

    // 789 obf: bootstrap.bj._wei
    method_546: (arg0: number) => void;

    // 789 obf: bootstrap.bj._wek
    method_545: (arg0: number) => void;

    // 789 obf: bootstrap.bj._wel
    method_711: (arg0: number) => boolean;

    // 789 obf: bootstrap.bj._mha
    method_455: (arg0: number, arg1: unknown) => void;

    // 789 obf: bootstrap.bj._mhb
    method_457: (arg0: number, arg1: unknown) => void;

    // 789 obf: bootstrap.bj._mhc
    method_459: (arg0: number) => boolean;

    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_540): PointLightEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_541): SSAOEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_542): SunLightShadows;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_543): FogEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_250): GlobalEnvironmentMapping;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_544): BloomEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_98): LevelsEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_545): ColourCorrectionEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_546): SkyboxEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_547): WaterExtinctionEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_548): class_33;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_549): CutoutEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_550): TemporalAntialiasingEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_551): DepthOfFieldEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_552): WobbleEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: typeof EffectId.field_553): LightScatteringEffect;
    // 789 obf: bootstrap.bj._kiz
    method_643(arg0: number): Effect;

    // 789 obf: bootstrap.bj._wem
    method_712: (
        arg0:
            | typeof EffectId.field_250
            | typeof EffectId.field_543
            | typeof EffectId.field_540
            | typeof EffectId.field_547
            | typeof EffectId.field_549
            | typeof EffectId.field_553,
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap.bj._weo
    method_713: () => unknown[];

    // 789 obf: bootstrap.bj._rm
    method_142: () => void;
}

// 789 obf: bootstrap.bj.a
// 789 obf: bootstrap.bj
export const EffectState = (arg0: {
    // 789 obf: bootstrap._bj
    field_259: typeof RT7Core & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
        gl: WebGLRenderingContext;
    } & {
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        gl: {
            field_185: unknown;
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
        bindOnscreenFramebuffer: (arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null) => void;
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_510: () => void;
        method_512: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        method_511: () => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setBlendState: (arg0: boolean) => void;
    } & {
        method_194: () => void;
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
        method_592: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        method_641: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        method_642: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                method_167: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                method_166: () => void;
                method_518: () => unknown;
            } | null
        ) => void;
        method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_188: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 789 obf: bootstrap._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7494: (
        arg0: {
            // 789 obf: bootstrap._emf
            field_698: Float32Array;
            // 789 obf: bootstrap._emi
            field_712: number;
            // 789 obf: bootstrap._emh
            field_709: Float32Array;
            // 789 obf: bootstrap._emg
            field_710: number;
            // 789 obf: bootstrap._emk
            field_711: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7495: (arg0: {
        // 789 obf: bootstrap._emf
        field_698: Float32Array;
        // 789 obf: bootstrap._emi
        field_712: number;
        // 789 obf: bootstrap._emh
        field_709: Float32Array;
        // 789 obf: bootstrap._emg
        field_710: number;
        // 789 obf: bootstrap._emk
        field_711: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_259;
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
        field_698: var11,
        field_710: -1,
        field_709: var11,
        field_712: -1,
        field_711: var11
    };
    const var17 = {
        field_698: var12,
        field_710: -1,
        field_709: var12,
        field_712: -1,
        field_711: var12
    };
    const var18 = {
        field_698: var13,
        field_710: -1,
        field_709: var13,
        field_712: -1,
        field_711: var13
    };
    const var19 = {
        field_698: var14,
        field_710: -1,
        field_709: var14,
        field_712: -1,
        field_711: var14
    };
    const var20 = {
        field_698: var15,
        field_710: -1,
        field_709: var15,
        field_712: -1,
        field_711: var15
    };
    const var21 = new Array<
        Effect & {
            // 789 obf: bootstrap._cyk
            method_515: () => void;

            // 789 obf: bootstrap.bind
            bind?: (
                arg0: GLProgram & {
                    // 789 obf: bootstrap._trg
                    method_494: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
                } & {
                    // 789 obf: bootstrap._tqo
                    method_488: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 789 obf: bootstrap._rm
            method_142?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_259 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_259;
        var21[EffectId.field_550] = new TemporalAntialiasingEffect({ field_259: var4 });
        var21[EffectId.field_250] = new GlobalEnvironmentMapping({ field_259: var4 });
        var21[EffectId.field_543] = new FogEffect({ field_259: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_259: var4
        });
        var21[EffectId.field_540] = new PointLightEffect({
            field_259: var4
        });
        var21[EffectId.field_541] = new SSAOEffect({
            field_259: var4
        });
        var21[EffectId.field_542] = new SunLightShadows({
            field_259: var4,
            field_742: var3
        });
        var21[EffectId.field_544] = new BloomEffect({
            field_259: var4
        });
        var21[EffectId.field_551] = new DepthOfFieldEffect({ field_259: var4 });
        var21[EffectId.field_552] = new WobbleEffect({
            field_259: var4
        });
        var21[EffectId.field_98] = new LevelsEffect({
            field_259: var4
        });
        var21[EffectId.field_545] = new ColourCorrectionEffect({
            field_259: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.field_546] = new SkyboxEffect({
            field_259: var4
        });
        var21[EffectId.field_547] = new WaterExtinctionEffect({ field_259: var4 });
        var21[EffectId.field_548] = new class_33({
            field_259: var4
        });
        var21[EffectId.field_549] = new CutoutEffect({
            field_259: var4
        });
        var21[EffectId.field_553] = new LightScatteringEffect({
            field_259: var4
        });
    } else {
        throw new Error('1331 ');
    }

    // 789 obf: bootstrap.bj._wdo
    var3.method_697 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_698[0], var16.field_698[1], var16.field_698[2], var16.field_698[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_515();
        }
    };

    // 789 obf: bootstrap.bj._wdq
    var3.method_698 = (): void => {
        var5 = false;
    };

    // 789 obf: bootstrap.bj._bkh
    var3.method_444 = (): void => {
        var3.method_699(var11, 0);
        var3.method_700(var12, 0);
        var3.method_701(var13, 0);
        var3.method_702(var14, 0);
        var3.method_703(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_444();
        }
    };

    // 789 obf: bootstrap.bj._wds
    var3.method_699 = (arg0: Float32Array, arg1: number): void => {
        method_7494(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_698[0], var16.field_698[1], var16.field_698[2], var16.field_698[3]);
        }
    };

    // 789 obf: bootstrap.bj._wdt
    var3.method_617 = (): void => {
        var4.gl.clearColor(var16.field_698[0], var16.field_698[1], var16.field_698[2], var16.field_698[3]);
    };

    // 789 obf: bootstrap.bj._wdv
    var3.method_700 = (arg0: Float32Array, arg1: number): void => {
        method_7494(var17, new Float32Array(arg0), arg1);
    };

    // 789 obf: bootstrap.bj._dew
    var3.method_88 = () => {
        return var17.field_698;
    };

    // 789 obf: bootstrap.bj._wdw
    var3.method_701 = (arg0: Float32Array, arg1: number): void => {
        method_7494(var18, new Float32Array(arg0), arg1);
    };

    // 789 obf: bootstrap.bj._deu
    var3.method_86 = () => {
        return var18.field_698;
    };

    // 789 obf: bootstrap.bj._wdy
    var3.method_702 = (arg0: Float32Array, arg1: number): void => {
        method_7494(var19, new Float32Array(arg0), arg1);
    };

    // 789 obf: bootstrap.bj._dev
    var3.method_87 = () => {
        return var19.field_698;
    };

    // 789 obf: bootstrap.bj._wea
    var3.method_703 = (arg0: Float32Array, arg1: number): void => {
        (vec3.normalize as ((arg0_2: typeof arg0) => number[]) & typeof vec3.normalize)(arg0);
        method_7494(var20, new Float32Array(arg0), arg1);
    };

    // 789 obf: bootstrap.bj._wec
    var3.method_704 = () => {
        return var20.field_698;
    };
    method_7494 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_698 = arg1;
            var7 = false;
            arg0.field_712 = 0;
        } else {
            arg0.field_709 = new Float32Array(arg0.field_698);
            arg0.field_710 = var8;
            arg0.field_711 = arg1;
            arg0.field_712 = var8 + arg2;
        }
    };

    // 789 obf: bootstrap.bj._wed
    Object.defineProperty(var3, 'method_644', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_488(ShaderElement.field_347.id) !== undefined) {
                arg0.method_494(ShaderElement.field_347, var17.field_698);
            }
            if (arg0.method_488(ShaderElement.field_349.id) !== undefined) {
                arg0.method_494(ShaderElement.field_349, var18.field_698);
            }
            if (arg0.method_488(ShaderElement.field_350.id) !== undefined) {
                arg0.method_494(ShaderElement.field_350, var19.field_698);
            }
            arg0.method_494(ShaderElement.field_348, var20.field_698);
        }
    });

    // 789 obf: bootstrap.bj._wee
    var3.method_705 = (): boolean => {
        return var9;
    };

    // 789 obf: bootstrap.bj._weg
    var3.method_706 = (): void => {
        var9 = true;
    };

    // 789 obf: bootstrap.bj._weh
    var3.method_707 = (): void => {
        var9 = false;
    };

    // 789 obf: bootstrap.bj._hqu
    var3.method_708 = (): boolean => {
        return var10;
    };

    // 789 obf: bootstrap.bj._hqt
    var3.method_709 = (): void => {
        var10 = true;
    };

    // 789 obf: bootstrap.bj._hqs
    var3.method_710 = (): void => {
        var10 = false;
    };

    // 789 obf: bootstrap.bj._wei
    var3.method_546 = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 789 obf: bootstrap.bj._wek
    var3.method_545 = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 789 obf: bootstrap.bj._wel
    var3.method_711 = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 789 obf: bootstrap.bj._mha
    var3.method_455 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_455(arg1);
    };

    // 789 obf: bootstrap.bj._mhb
    var3.method_457 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_457(arg1);
    };

    // 789 obf: bootstrap.bj._mhc
    var3.method_459 = (arg0: number) => {
        return var21[arg0].method_459();
    };

    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_540): PointLightEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_541): SSAOEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_542): SunLightShadows;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_543): FogEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_250): GlobalEnvironmentMapping;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_544): BloomEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_98): LevelsEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_545): ColourCorrectionEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_546): SkyboxEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_547): WaterExtinctionEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_548): class_33;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_549): CutoutEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_550): TemporalAntialiasingEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_551): DepthOfFieldEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_552): WobbleEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: typeof EffectId.field_553): LightScatteringEffect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: number): Effect;
    // 789 obf: bootstrap.bj._kiz
    function method_643(arg0: number) {
        return var21[arg0];
    }
    var3.method_643 = method_643;

    // 789 obf: bootstrap.bj._wem
    Object.defineProperty(var3, 'method_712', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_250
                | typeof EffectId.field_543
                | typeof EffectId.field_540
                | typeof EffectId.field_547
                | typeof EffectId.field_549
                | typeof EffectId.field_553,
            arg1: GLProgram & {
                // 789 obf: bootstrap._trg
                method_494: (arg0: unknown, arg1: Float32Array | Int32Array | number) => void;
            } & {
                // 789 obf: bootstrap._tqo
                method_488: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 789 obf: bootstrap.bj._weo
    var3.method_713 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_550].isEnabled() && !var21[EffectId.field_550].method_453()) {
            var1.push(var21[EffectId.field_550]);
        }
        if (var21[EffectId.field_549].isEnabled() && !var21[EffectId.field_549].method_453()) {
            var1.push(var21[EffectId.field_549]);
        }
        if (var21[EffectId.field_541].isEnabled() && !var21[EffectId.field_541].method_453()) {
            var1.push(var21[EffectId.field_541]);
        }
        if (var21[EffectId.field_544].isEnabled() && !var21[EffectId.field_544].method_453()) {
            var1.push(var21[EffectId.field_544]);
        }
        if (var21[EffectId.field_551].isEnabled() && !var21[EffectId.field_551].method_453()) {
            var1.push(var21[EffectId.field_551]);
        }
        if (var21[EffectId.field_552].isEnabled() && !var21[EffectId.field_552].method_453()) {
            var1.push(var21[EffectId.field_552]);
        }
        if (var21[EffectId.field_98].isEnabled() && !var21[EffectId.field_98].method_453()) {
            var1.push(var21[EffectId.field_98]);
        }
        if (var21[EffectId.field_545].isEnabled() && !var21[EffectId.field_545].method_453()) {
            var1.push(var21[EffectId.field_545]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_453()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 789 obf: bootstrap.bj._rm
    var3.method_142 = (): void => {
        var8++;
        method_7495(var16);
        if (method_7495(var17)) {
            var7 = false;
        }
        if (method_7495(var18)) {
            var7 = false;
        }
        if (method_7495(var19)) {
            var7 = false;
        }
        if (method_7495(var20)) {
            var7 = false;
        }
        var21[EffectId.field_543].method_142!(var8);
        var21[EffectId.field_98].method_142!(var8);
        var21[EffectId.field_545].method_142!(var8);
        var21[EffectId.field_541].method_142!(var8);
        var21[EffectId.field_544].method_142!(var8);
        var21[EffectId.field_551].method_142!(var8);
        var21[EffectId.field_552].method_142!(var8);
        var21[EffectId.field_546].method_142!(var8);
    };
    method_7495 = (arg0) => {
        if (arg0.field_712 >= var8) {
            const var1 = (var8 - arg0.field_710) / (arg0.field_712 - arg0.field_710);
            for (let var2 = 0; var2 < arg0.field_709.length; var2++) {
                arg0.field_698[var2] = arg0.field_709[var2] + var1 * (arg0.field_711[var2] - arg0.field_709[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
