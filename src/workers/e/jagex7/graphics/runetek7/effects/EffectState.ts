import type { Effect } from './Effect';
import type { GLProgram } from '../../../hal/render/shaders/GLProgram';
import { vec3 } from '../../../glMatrix/vec3';
import { BloomEffect } from '../../postprocess/effects/BloomEffect';
import { ColourCorrectionEffect } from '../../postprocess/effects/ColourCorrectionEffect';
import { DepthOfFieldEffect } from '../../postprocess/effects/DepthOfFieldEffect';
import { FXAAEffect } from '../../postprocess/effects/FXAAEffect';
import { LevelsEffect } from '../../postprocess/effects/LevelsEffect';
import { TemporalAntialiasingEffect } from '../../postprocess/effects/TemporalAntialiasingEffect';
import { WobbleEffect } from '../../postprocess/effects/WobbleEffect';
import { ShaderElement } from '../materials/shaders/ShaderElement';
import { PickingEffect } from '../picking/PickingEffect';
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

// 783 obf: e.dkj
export interface EffectState {
    // 783 obf: e.dkj._rxj
    method_5442: () => void;

    // 783 obf: e.dkj._rxl
    method_5443: () => void;

    // 783 obf: e.dkj._yh
    reset: () => void;

    // 783 obf: e.dkj._rxn
    method_5444: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e.dkj._rxq
    method_5445: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e.dkj._rxs
    method_5446: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e.dkj._rxt
    method_5447: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e.dkj._rxu
    method_5448: (arg0: Float32Array, arg1: number) => void;

    // 783 obf: e.dkj._rxp
    method_5426: () => void;

    // 783 obf: e.dkj._dvo
    method_5449: () => Float32Array;

    // 783 obf: e.dkj._dvl
    method_5450: () => Float32Array;

    // 783 obf: e.dkj._dvm
    method_5451: () => Float32Array;

    // 783 obf: e.dkj._rxw
    method_5452: () => Float32Array;

    // 783 obf: e.dkj._rxy
    method_5402: (arg0: GLProgram) => void;

    // 783 obf: e.dkj._rxz
    method_5453: () => boolean;

    // 783 obf: e.dkj._ryb
    method_5454: () => void;

    // 783 obf: e.dkj._ryc
    method_5455: () => void;

    // 783 obf: e.dkj._nig
    method_5456: () => boolean;

    // 783 obf: e.dkj._nie
    method_5457: () => void;

    // 783 obf: e.dkj._nic
    method_5458: () => void;

    // 783 obf: e.dkj._rye
    enableEffect: (arg0: number) => void;

    // 783 obf: e.dkj._ryg
    disableEffect: (arg0: number) => void;

    // 783 obf: e.dkj._ryh
    isEffectEnabled: (arg0: number) => boolean;

    // 783 obf: e.dkj._yd
    method_5283: (arg0: number, arg1: unknown) => void;

    // 783 obf: e.dkj._ye
    method_5285: (arg0: number, arg1: unknown) => void;

    // 783 obf: e.dkj._yg
    method_5287: (arg0: number) => boolean;

    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6874): SSAOEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7085): FogEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7086): GlobalEnvironmentMapping;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7087): BloomEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7088): ColourCorrectionEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7089): WaterExtinctionEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7090): PickingEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6876): CutoutEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7057): TemporalAntialiasingEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_7062): DepthOfFieldEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.field_6888): WobbleEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 783 obf: e.dkj._qow
    getEffect(arg0: number): Effect;

    // 783 obf: e.dkj._ryi
    method_5459: (
        arg0:
            | typeof EffectId.field_7086
            | typeof EffectId.field_7085
            | typeof EffectId.POINTLIGHT
            | typeof EffectId.field_7089
            | typeof EffectId.field_6876
            | typeof EffectId.LIGHT_SCATTERING,
        arg1: unknown
    ) => void;

    // 783 obf: e.dkj._ryk
    method_5460: () => unknown[];

    // 783 obf: e.dkj._bfc
    mainLogic: () => void;
}

// 783 obf: e.dkj.a
// 783 obf: e.dkj
export const EffectState = (arg0: {
    // 783 obf: e._bi
    field_7069: {
        enableDepth: () => void;
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
        gl: WebGLRenderingContext;
        method_5294: () => void;
        disableDepth: () => void;
        bindOnscreenFramebuffer: (arg0: unknown) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setBlendState: (arg0: boolean) => void;
    } & {
        bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    } & {
        method_5293: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        viewportWidth: number;
        viewportHeight: number;
        bindOnscreenFramebuffer: (
            arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;
    } & {
        disableScissorTest: () => void;
        bindOnscreenFramebuffer: (
            arg0: {
                incRefCount: () => void;
                decRefCount: () => void;
                getDepthTexture: () => unknown;
                getColorTexture: () => unknown;
            } | null
        ) => void;
        isDepthTextureSupported: () => unknown;
        bindTexture: (arg0: unknown, arg1: undefined, arg2: number) => unknown;
    } & {
        bindOnscreenFramebuffer: (arg0: null) => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                getDepthTexture: () => unknown;
                getColorTexture: () => unknown;
                incRefCount: () => void;
                decRefCount: () => void;
            } | null
        ) => void;
    } & {
        disableDepthMask: () => void;
        enableDepthMask: () => void;
    } & {
        bindOnscreenFramebuffer: (
            arg0: {
                decRefCount: () => void;
                getWidth: () => unknown;
                getHeight: () => unknown;
                incRefCount: () => void;
                getColorTexture: () => unknown;
            } | null
        ) => void;
        setViewport: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
    } & {
        method_5293: (arg0: number | undefined, arg1: number | undefined, arg2: boolean, arg3: boolean, arg4: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { getWidth: () => number; getHeight: () => number } | undefined) => void;
    };
    // 783 obf: e._bk
    js5ResourceProvider: {
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    };
}) => {
    let method_7823: (
        arg0: {
            // 783 obf: e._gej
            field_7074: Float32Array;
            // 783 obf: e._gen
            field_7193: number;
            // 783 obf: e._gem
            field_7190: Float32Array;
            // 783 obf: e._gel
            field_7191: number;
            // 783 obf: e._geo
            field_7192: Float32Array;
        },
        arg1: Float32Array,
        arg2: number
    ) => void;
    let method_7824: (arg0: {
        // 783 obf: e._gej
        field_7074: Float32Array;
        // 783 obf: e._gen
        field_7193: number;
        // 783 obf: e._gem
        field_7190: Float32Array;
        // 783 obf: e._gel
        field_7191: number;
        // 783 obf: e._geo
        field_7192: Float32Array;
    }) => boolean;

    const var3 = {} as EffectState;
    let var4: typeof arg0.field_7069;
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
        field_7074: var11,
        field_7191: -1,
        field_7190: var11,
        field_7193: -1,
        field_7192: var11
    };
    const var17 = {
        field_7074: var12,
        field_7191: -1,
        field_7190: var12,
        field_7193: -1,
        field_7192: var12
    };
    const var18 = {
        field_7074: var13,
        field_7191: -1,
        field_7190: var13,
        field_7193: -1,
        field_7192: var13
    };
    const var19 = {
        field_7074: var14,
        field_7191: -1,
        field_7190: var14,
        field_7193: -1,
        field_7192: var14
    };
    const var20 = {
        field_7074: var15,
        field_7191: -1,
        field_7190: var15,
        field_7193: -1,
        field_7192: var15
    };
    const var21 = new Array<
        Effect & {
            // 783 obf: e._cjs
            method_5302: () => void;

            // 783 obf: e.bind
            bind?: (
                arg0: GLProgram & {
                    // 783 obf: e._nke
                    method_5265: (arg0: number) => WebGLUniformLocation | null;
                }
            ) => void;

            // 783 obf: e._bfc
            mainLogic?: (arg0: number) => void;
        }
    >(0);
    if (arg0.field_7069 !== undefined && arg0.js5ResourceProvider !== undefined) {
        var4 = arg0.field_7069;
        var21[EffectId.field_7057] = new TemporalAntialiasingEffect({ field_7069: var4 });
        var21[EffectId.field_7086] = new GlobalEnvironmentMapping({ field_7069: var4 });
        var21[EffectId.field_7085] = new FogEffect({ field_7069: var4 });
        var21[EffectId.FXAA] = new FXAAEffect({
            field_7069: var4
        });
        var21[EffectId.POINTLIGHT] = new PointLightEffect({
            field_7069: var4
        });
        var21[EffectId.field_6874] = new SSAOEffect({
            field_7069: var4
        });
        var21[EffectId.SUNLIGHT_SHADOWS] = new SunLightShadows({
            field_7069: var4,
            field_7204: var3
        });
        var21[EffectId.field_7087] = new BloomEffect({
            field_7069: var4
        });
        var21[EffectId.field_7062] = new DepthOfFieldEffect({ field_7069: var4 });
        var21[EffectId.field_6888] = new WobbleEffect({
            field_7069: var4
        });
        var21[EffectId.LEVELS] = new LevelsEffect({
            field_7069: var4
        });
        var21[EffectId.field_7088] = new ColourCorrectionEffect({
            field_7069: var4,
            js5ResourceProvider: arg0.js5ResourceProvider
        });
        var21[EffectId.SKYBOX] = new SkyboxEffect({
            field_7069: var4
        });
        var21[EffectId.field_7089] = new WaterExtinctionEffect({ field_7069: var4 });
        var21[EffectId.field_7090] = new PickingEffect({ field_7069: var4 });
        var21[EffectId.field_6876] = new CutoutEffect({
            field_7069: var4
        });
        var21[EffectId.LIGHT_SCATTERING] = new LightScatteringEffect({ field_7069: var4 });
    } else {
        throw new Error('2170 ');
    }

    // 783 obf: e.dkj._rxj
    var3.method_5442 = (): void => {
        var5 = true;
        var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
        var6 = null;
        var7 = false;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].method_5302();
        }
    };

    // 783 obf: e.dkj._rxl
    var3.method_5443 = (): void => {
        var5 = false;
    };

    // 783 obf: e.dkj._yh
    var3.reset = (): void => {
        var3.method_5444(var11, 0);
        var3.method_5445(var12, 0);
        var3.method_5446(var13, 0);
        var3.method_5447(var14, 0);
        var3.method_5448(var15, 0);
        var9 = true;
        for (let var1 = 0; var1 < var21.length; var1++) {
            var21[var1].reset();
        }
    };

    // 783 obf: e.dkj._rxn
    var3.method_5444 = (arg0: Float32Array, arg1: number): void => {
        method_7823(var16, new Float32Array(arg0), arg1);
        if (arg1 === 0) {
            var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
        }
    };

    // 783 obf: e.dkj._rxp
    var3.method_5426 = (): void => {
        var4.gl.clearColor(var16.field_7074[0], var16.field_7074[1], var16.field_7074[2], var16.field_7074[3]);
    };

    // 783 obf: e.dkj._rxq
    var3.method_5445 = (arg0: Float32Array, arg1: number): void => {
        method_7823(var17, new Float32Array(arg0), arg1);
    };

    // 783 obf: e.dkj._dvo
    var3.method_5449 = () => {
        return var17.field_7074;
    };

    // 783 obf: e.dkj._rxs
    var3.method_5446 = (arg0: Float32Array, arg1: number): void => {
        method_7823(var18, new Float32Array(arg0), arg1);
    };

    // 783 obf: e.dkj._dvl
    var3.method_5450 = () => {
        return var18.field_7074;
    };

    // 783 obf: e.dkj._rxt
    var3.method_5447 = (arg0: Float32Array, arg1: number): void => {
        method_7823(var19, new Float32Array(arg0), arg1);
    };

    // 783 obf: e.dkj._dvm
    var3.method_5451 = () => {
        return var19.field_7074;
    };

    // 783 obf: e.dkj._rxu
    var3.method_5448 = (arg0: Float32Array, arg1: number): void => {
        vec3.normalize(arg0);
        method_7823(var20, new Float32Array(arg0), arg1);
    };

    // 783 obf: e.dkj._rxw
    var3.method_5452 = () => {
        return var20.field_7074;
    };
    method_7823 = (arg0, arg1: Float32Array, arg2: number): void => {
        if (arg2 < 1) {
            arg0.field_7074 = arg1;
            var7 = false;
            arg0.field_7193 = 0;
        } else {
            arg0.field_7190 = new Float32Array(arg0.field_7074);
            arg0.field_7191 = var8;
            arg0.field_7192 = arg1;
            arg0.field_7193 = var8 + arg2;
        }
    };

    // 783 obf: e.dkj._rxy
    Object.defineProperty(var3, 'method_5402', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: GLProgram): void => {
            if (arg0.method_5265(ShaderElement.field_6904.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6904, var17.field_7074);
            }
            if (arg0.method_5265(ShaderElement.field_6906.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6906, var18.field_7074);
            }
            if (arg0.method_5265(ShaderElement.field_6907.id) !== undefined) {
                arg0.setUniform(ShaderElement.field_6907, var19.field_7074);
            }
            arg0.setUniform(ShaderElement.field_6905, var20.field_7074);
        }
    });

    // 783 obf: e.dkj._rxz
    var3.method_5453 = (): boolean => {
        return var9;
    };

    // 783 obf: e.dkj._ryb
    var3.method_5454 = (): void => {
        var9 = true;
    };

    // 783 obf: e.dkj._ryc
    var3.method_5455 = (): void => {
        var9 = false;
    };

    // 783 obf: e.dkj._nig
    var3.method_5456 = (): boolean => {
        return var10;
    };

    // 783 obf: e.dkj._nie
    var3.method_5457 = (): void => {
        var10 = true;
    };

    // 783 obf: e.dkj._nic
    var3.method_5458 = (): void => {
        var10 = false;
    };

    // 783 obf: e.dkj._rye
    var3.enableEffect = (arg0: number): void => {
        var21[arg0].enable();
    };

    // 783 obf: e.dkj._ryg
    var3.disableEffect = (arg0: number): void => {
        var21[arg0].disable();
    };

    // 783 obf: e.dkj._ryh
    var3.isEffectEnabled = (arg0: number) => {
        return var21[arg0].isEnabled();
    };

    // 783 obf: e.dkj._yd
    var3.method_5283 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5283(arg1);
    };

    // 783 obf: e.dkj._ye
    var3.method_5285 = (arg0: number, arg1: unknown): void => {
        var21[arg0].method_5285(arg1);
    };

    // 783 obf: e.dkj._yg
    var3.method_5287 = (arg0: number) => {
        return var21[arg0].method_5287();
    };

    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.POINTLIGHT): PointLightEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6874): SSAOEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SUNLIGHT_SHADOWS): SunLightShadows;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7085): FogEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7086): GlobalEnvironmentMapping;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7087): BloomEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LEVELS): LevelsEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7088): ColourCorrectionEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.SKYBOX): SkyboxEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7089): WaterExtinctionEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7090): PickingEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6876): CutoutEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.FXAA): FXAAEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7057): TemporalAntialiasingEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_7062): DepthOfFieldEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.field_6888): WobbleEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: typeof EffectId.LIGHT_SCATTERING): LightScatteringEffect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: number): Effect;
    // 783 obf: e.dkj._qow
    function getEffect(arg0: number) {
        return var21[arg0];
    }
    var3.getEffect = getEffect;

    // 783 obf: e.dkj._ryi
    Object.defineProperty(var3, 'method_5459', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0:
                | typeof EffectId.field_7086
                | typeof EffectId.field_7085
                | typeof EffectId.POINTLIGHT
                | typeof EffectId.field_7089
                | typeof EffectId.field_6876
                | typeof EffectId.LIGHT_SCATTERING,
            arg1: GLProgram & {
                // 783 obf: e._nke
                method_5265: (arg0: number) => WebGLUniformLocation | null;
            }
        ): void => {
            var21[arg0].bind!(arg1);
        }
    });

    // 783 obf: e.dkj._ryk
    var3.method_5460 = () => {
        const var1 = new Array<unknown>(0);
        if (var21[EffectId.field_7057].isEnabled() && !var21[EffectId.field_7057].method_5281()) {
            var1.push(var21[EffectId.field_7057]);
        }
        if (var21[EffectId.field_6876].isEnabled() && !var21[EffectId.field_6876].method_5281()) {
            var1.push(var21[EffectId.field_6876]);
        }
        if (var21[EffectId.field_6874].isEnabled() && !var21[EffectId.field_6874].method_5281()) {
            var1.push(var21[EffectId.field_6874]);
        }
        if (var21[EffectId.field_7087].isEnabled() && !var21[EffectId.field_7087].method_5281()) {
            var1.push(var21[EffectId.field_7087]);
        }
        if (var21[EffectId.field_7062].isEnabled() && !var21[EffectId.field_7062].method_5281()) {
            var1.push(var21[EffectId.field_7062]);
        }
        if (var21[EffectId.field_6888].isEnabled() && !var21[EffectId.field_6888].method_5281()) {
            var1.push(var21[EffectId.field_6888]);
        }
        if (var21[EffectId.LEVELS].isEnabled() && !var21[EffectId.LEVELS].method_5281()) {
            var1.push(var21[EffectId.LEVELS]);
        }
        if (var21[EffectId.field_7088].isEnabled() && !var21[EffectId.field_7088].method_5281()) {
            var1.push(var21[EffectId.field_7088]);
        }
        if (var21[EffectId.FXAA].isEnabled() && !var21[EffectId.FXAA].method_5281()) {
            var1.push(var21[EffectId.FXAA]);
        }
        return var1;
    };

    // 783 obf: e.dkj._bfc
    var3.mainLogic = (): void => {
        var8++;
        method_7824(var16);
        if (method_7824(var17)) {
            var7 = false;
        }
        if (method_7824(var18)) {
            var7 = false;
        }
        if (method_7824(var19)) {
            var7 = false;
        }
        if (method_7824(var20)) {
            var7 = false;
        }
        var21[EffectId.field_7085].mainLogic!(var8);
        var21[EffectId.LEVELS].mainLogic!(var8);
        var21[EffectId.field_7088].mainLogic!(var8);
        var21[EffectId.field_6874].mainLogic!(var8);
        var21[EffectId.field_7087].mainLogic!(var8);
        var21[EffectId.field_7062].mainLogic!(var8);
        var21[EffectId.field_6888].mainLogic!(var8);
        var21[EffectId.SKYBOX].mainLogic!(var8);
    };
    method_7824 = (arg0) => {
        if (arg0.field_7193 >= var8) {
            const var1 = (var8 - arg0.field_7191) / (arg0.field_7193 - arg0.field_7191);
            for (let var2 = 0; var2 < arg0.field_7190.length; var2++) {
                arg0.field_7074[var2] = arg0.field_7190[var2] + var1 * (arg0.field_7192[var2] - arg0.field_7190[var2]);
            }
            return true;
        } else {
            return false;
        }
    };
    return var3;
};
